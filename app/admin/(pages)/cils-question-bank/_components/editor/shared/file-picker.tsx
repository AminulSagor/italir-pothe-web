"use client";

import { useState, type DragEvent, type ReactNode } from "react";

interface FilePickerProps {
  accept: string;
  disabled?: boolean;
  className?: string;
  /** Added while a file is held above the area. */
  overClassName?: string;
  onFile: (file: File) => void;
  children: ReactNode;
}

/** An area to click or to drop a file on. */
const FilePicker = ({
  accept,
  disabled = false,
  className = "",
  overClassName = "",
  onFile,
  children,
}: FilePickerProps) => {
  const [isOver, setIsOver] = useState(false);

  const choose = (file?: File) => {
    if (file && !disabled) onFile(file);
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsOver(false);
    choose(event.dataTransfer.files[0]);
  };

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      // "relative" keeps the hidden input inside, or it makes the whole page longer.
      className={`relative cursor-pointer focus-within:border-[#2E5A12] ${className} ${isOver ? overClassName : ""}`}
    >
      <input
        type="file"
        accept={accept}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          choose(event.target.files?.[0]);
          // Lets the same file be chosen again after an error.
          event.target.value = "";
        }}
      />
      {children}
    </label>
  );
};

export default FilePicker;
