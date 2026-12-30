"use client";

import { PrinterIcon } from "./Icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
    >
      <PrinterIcon className="h-4 w-4" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
