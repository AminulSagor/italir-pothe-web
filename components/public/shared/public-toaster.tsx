"use client";

import { Toaster } from "react-hot-toast";

export function PublicToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "14px",
          background: "#ffffff",
          color: "#12240A",
          border: "1px solid #E4E8E1",
        },
        success: {
          duration: 5000,
        },
        error: {
          duration: 5000,
        },
      }}
    />
  );
}
