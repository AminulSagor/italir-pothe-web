import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

import { service_URL } from "@/config/env";
import { removeAuthUser } from "@/utils/auth_user_util";
import { getToken, removeToken } from "@/utils/cookies_util";

type ApiErrorPayload = {
  message?: string | string[];
  error?: string;
  statusCode?: number;
};

export type ServiceClientError = Error & {
  response?: {
    status: number;
    data: ApiErrorPayload;
  };
};

export interface ServiceFileDownload {
  blob: Blob;
  fileName: string;
  contentType: string;
}

const getErrorMessage = (payload?: ApiErrorPayload) => {
  if (!payload) return "Request failed";

  if (Array.isArray(payload.message)) {
    return payload.message.join(", ");
  }

  return payload.message || payload.error || "Request failed";
};

const createServiceError = (
  status: number,
  data: ApiErrorPayload,
): ServiceClientError => {
  const error = new Error(getErrorMessage(data)) as ServiceClientError;

  error.response = {
    status,
    data,
  };

  return error;
};

const normalizeApiErrorPayload = async (
  data: ApiErrorPayload | Blob | undefined,
  fallbackMessage: string,
): Promise<ApiErrorPayload> => {
  if (typeof Blob !== "undefined" && data instanceof Blob) {
    try {
      const text = await data.text();

      if (text) {
        try {
          return JSON.parse(text) as ApiErrorPayload;
        } catch {
          return { message: text };
        }
      }
    } catch {
      // Fall through to the generic payload below.
    }
  }

  if (data && !(typeof Blob !== "undefined" && data instanceof Blob)) {
    return data as ApiErrorPayload;
  }

  return { message: fallbackMessage };
};

const getFileNameFromContentDisposition = (contentDisposition?: string) => {
  if (!contentDisposition) {
    return "";
  }

  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);

  if (utf8Match?.[1]) {
    return decodeURIComponent(utf8Match[1].replace(/"/g, ""));
  }

  const normalMatch = contentDisposition.match(/filename="?([^"]+)"?/i);

  return normalMatch?.[1] || "";
};

const apiClient = axios.create({
  baseURL: service_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorPayload | Blob>) => {
    const status = error.response?.status || 500;
    const data = await normalizeApiErrorPayload(
      error.response?.data,
      error.message || "Request failed",
    );

    data.statusCode ??= status;

    if (status === 401) {
      removeToken();
      removeAuthUser();

      if (
        typeof window !== "undefined" &&
        !window.location.pathname.includes("/auth")
      ) {
        window.location.href = "/auth";
      }
    }

    return Promise.reject(createServiceError(status, data));
  },
);

export const serviceClient = {
  get: async <T>(path: string) => {
    const response = await apiClient.get<T>(path);

    return response.data;
  },

  getFile: async (
    path: string,
    fallbackFileName: string,
  ): Promise<ServiceFileDownload> => {
    const response = await apiClient.get<Blob>(path, {
      responseType: "blob",
    });

    const headers = response.headers as Record<string, string | undefined>;

    const contentType =
      headers["content-type"] ||
      response.data.type ||
      "application/octet-stream";

    const fileName =
      getFileNameFromContentDisposition(headers["content-disposition"]) ||
      fallbackFileName;

    return {
      blob: response.data,
      fileName,
      contentType,
    };
  },

  post: async <T>(path: string, body?: unknown) => {
    const response = await apiClient.post<T>(path, body);

    return response.data;
  },

  postForm: async <T>(path: string, body: FormData) => {
    const response = await apiClient.post<T>(path, body, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  },

  postFile: async (
    path: string,
    body: unknown,
    fallbackFileName: string,
  ): Promise<ServiceFileDownload> => {
    const response = await apiClient.post<Blob>(path, body, {
      responseType: "blob",
    });

    const headers = response.headers as Record<string, string | undefined>;

    const contentType =
      headers["content-type"] ||
      response.data.type ||
      "application/octet-stream";

    const fileName =
      getFileNameFromContentDisposition(headers["content-disposition"]) ||
      fallbackFileName;

    return {
      blob: response.data,
      fileName,
      contentType,
    };
  },

  patch: async <T>(path: string, body?: unknown) => {
    const response = await apiClient.patch<T>(path, body);

    return response.data;
  },

  patchForm: async <T>(path: string, body: FormData) => {
    const response = await apiClient.patch<T>(path, body, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  },

  put: async <T>(path: string, body?: unknown) => {
    const response = await apiClient.put<T>(path, body);

    return response.data;
  },

  delete: async <T>(path: string) => {
    const response = await apiClient.delete<T>(path);

    return response.data;
  },

  deleteWithBody: async <T>(path: string, body: unknown) => {
    const response = await apiClient.delete<T>(path, { data: body });

    return response.data;
  },
};
