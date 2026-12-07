"use client";

import { DEFAULT_MANAGED_AUDIO } from "@/mock/audio-management/audio-management.mock";
import type { ManagedAudio } from "@/types/audio-management/audio-management.type";

const STORAGE_KEY = "italir-pothe-managed-audio-v1";
const DB_NAME = "italir-pothe-audio-files";
const DB_STORE = "files";

function enforceAudioVisibility(records: ManagedAudio[]): ManagedAudio[] {
  return records.map((record) =>
    record.status === "draft" && record.isPublic
      ? { ...record, isPublic: false }
      : record,
  );
}

export function loadManagedAudio(): ManagedAudio[] {
  if (typeof window === "undefined") return DEFAULT_MANAGED_AUDIO;

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_MANAGED_AUDIO));
    return DEFAULT_MANAGED_AUDIO;
  }

  try {
    const parsed = JSON.parse(saved) as ManagedAudio[];
    if (!Array.isArray(parsed)) return DEFAULT_MANAGED_AUDIO;

    const normalized = enforceAudioVisibility(parsed);
    if (normalized.some((record, index) => record !== parsed[index])) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return DEFAULT_MANAGED_AUDIO;
  }
}

export function saveManagedAudio(records: ManagedAudio[]): void {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(enforceAudioVisibility(records)),
  );
  window.dispatchEvent(new Event("italir-audio-updated"));
}

export function createAudioId(): string {
  return `audio-${crypto.randomUUID()}`;
}

export function slugifyAudioTitle(value: string): string {
  const slug = value
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || `audio-${Date.now()}`;
}

function openAudioDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(DB_STORE)) {
        database.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function storeAudioFile(id: string, file: File): Promise<void> {
  const database = await openAudioDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(DB_STORE, "readwrite");
    transaction.objectStore(DB_STORE).put(file, id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  database.close();
}

export async function getStoredAudioUrl(id: string): Promise<string | null> {
  const database = await openAudioDatabase();
  const blob = await new Promise<Blob | undefined>((resolve, reject) => {
    const transaction = database.transaction(DB_STORE, "readonly");
    const request = transaction.objectStore(DB_STORE).get(id);
    request.onsuccess = () => resolve(request.result as Blob | undefined);
    request.onerror = () => reject(request.error);
  });
  database.close();
  return blob ? URL.createObjectURL(blob) : null;
}

export async function deleteStoredAudio(id: string): Promise<void> {
  const database = await openAudioDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(DB_STORE, "readwrite");
    transaction.objectStore(DB_STORE).delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  database.close();
}
