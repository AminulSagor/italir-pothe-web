import { useCallback, useRef } from "react";

/** Keeps finished uploads, so pressing publish again does not repeat them. */
export const useUploadOnce = () => {
  const uploadedIds = useRef(new Map<File, string>());

  return useCallback(
    async (file: File, upload: (file: File) => Promise<string>) => {
      const uploadedId = uploadedIds.current.get(file);
      if (uploadedId) return uploadedId;

      const fileId = await upload(file);
      uploadedIds.current.set(file, fileId);

      return fileId;
    },
    [],
  );
};
