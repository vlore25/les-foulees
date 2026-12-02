"use client";

import React, { useState } from "react";
import { Label } from "./Label";

interface FileInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  buttonText?: string;
  placeholder?: string;
  label?: string;
}

export const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
  ({ buttonText = "Choisir un fichier", placeholder = "Aucun fichier sélectionné", label, id, className, ...props }, ref) => {
    const [fileName, setFileName] = useState("");
    const defaultId = React.useId();
    const inputId = id || defaultId;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      setFileName(file ? file.name : "");
      if (props.onChange) {
        props.onChange(e);
      }
    };

    return (
      <div className="space-y-2 w-full sm:max-w-md lg:max-w-lg">
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <div className="relative">
          <input
            {...props}
            ref={ref}
            id={inputId}
            type="file"
            className="hidden"
            onChange={handleChange}
          />
          <label
            htmlFor={inputId}
            className="flex items-center h-9 gap-3 w-full border border-input rounded-sm bg-secondary-background cursor-pointer hover:bg-slate-50/80 transition-colors"
          >
            <span className="bg-primary hover:bg-primary-500 h-full text-muted text-[10px] font-semibold capitalize tracking-wider px-3.5 py-2 rounded-r-sm transition-colors shrink-0">
              {buttonText}
            </span>
            <span className="text-xs text-slate-500 truncate">
              {fileName || placeholder}
            </span>
          </label>
        </div>
      </div>
    );
  }
);

FileInput.displayName = "FileInput";
