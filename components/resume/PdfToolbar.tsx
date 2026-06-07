"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PdfToolbarProps {
  onPrint: () => void;
  disabled?: boolean;
}

export function PdfToolbar({ onPrint, disabled }: PdfToolbarProps) {
  return (
    <div className="flex items-center gap-2 print:hidden">
      <Button
        onClick={onPrint}
        disabled={disabled}
        className="gap-2"
        variant="default"
      >
        <Printer className="h-4 w-4" />
        Download PDF
      </Button>
      <span className="hidden text-xs text-zinc-500 sm:inline">
        (Browser print dialog)
      </span>
    </div>
  );
}
