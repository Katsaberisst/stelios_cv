"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!copied) throw new Error("Copy command unsuccessful");
      }
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("failed");
      window.setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-1.5 text-sm font-medium text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
      >
        {status === "copied" ? (
          <>
            <CheckIcon className="h-4 w-4 text-accent" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-4 w-4" />
            <span>Copy email</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `Copied ${email} to clipboard`
          : status === "failed"
            ? "Could not copy email address automatically"
            : ""}
      </span>
    </span>
  );
}
