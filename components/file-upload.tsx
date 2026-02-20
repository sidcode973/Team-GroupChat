"use client";

import { X } from "lucide-react";
import Image from "next/image";

import { UploadDropzone } from "@/lib/uploadthing";
import { Button } from "./ui/button";

interface FileUploadProps {
  onChange: (url?: string) => void;
  value: string;
  endpoint: "messageFile" | "serverImage";
}

export const FileUpload = ({ onChange, value, endpoint }: FileUploadProps) => {
      
    const fileType = value?.split(".").pop() ; 

    if (value && fileType !== "pdf") {
        return (
            <div className="relative h-20 w-20">
                <Image
                fill
                src = {value}
                alt="Upload"
                className="rounded-full"
                />
                <Button
                  type="button"
                  onClick={() => onChange("")}
                  className="
                  absolute top-1 right-1 h-6 w-6 min-h-6 min-w-6 p-0
                  rounded-full bg-rose-500/90 text-white flex items-center justify-center
                  shadow-md transition hover:bg-rose-600 hover:scale-105 active:scale-95
                  "
>
                <X className="h-3.5 w-3.5" />
                </Button>

            </div>
        )
    }
  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        onChange(res?.[0]?.ufsUrl);
      }}
      onUploadError={(error: Error) => {
        console.error(error.message);
      }}
      appearance={{
        /* OUTER CARD */
        container:
          "group w-44 h-32 rounded-xl border border-zinc-200 bg-zinc-50/70 backdrop-blur-sm shadow-sm " +
          "flex flex-col items-center justify-center gap-1.5 transition " +
          "hover:border-indigo-400 hover:bg-white hover:shadow-md",
        /* MAIN TEXT */
        label:
          "text-zinc-700 text-sm font-medium transition group-hover:text-indigo-600",
        /* SUBTEXT */
        allowedContent:
          "text-zinc-400 text-xs",
        /* BUTTON */
        button:
          "mt-1 bg-indigo-600 text-white text-xs px-2 py-1.5 rounded-md " +
          "shadow-sm transition hover:bg-indigo-700 hover:shadow focus:outline-none",
        
      }}
    />
  );
};
