"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { AIConnectionTestResult } from "@/types/ai";

interface TestConnectionButtonProps {
  apiKey?: string; // If provided, use this; otherwise use saved key
  model?: string;
  onResult?: (result: AIConnectionTestResult) => void;
  disabled?: boolean;
  className?: string;
}

export function TestConnectionButton({
  apiKey,
  model,
  onResult,
  disabled,
  className,
}: TestConnectionButtonProps) {
  const [isTesting, setIsTesting] = useState(false);
  const [lastResult, setLastResult] = useState<AIConnectionTestResult | null>(null);

  const handleTest = async () => {
    setIsTesting(true);
    setLastResult(null);

    try {
      // Determine which key to test: typed one or saved one
      // The parent should pass the appropriate key or we can fetch saved here
      // For flexibility, if apiKey prop is provided use it, else the route will handle? 
      // Actually, better to always pass the key the caller wants to test.
      // If neither, we can error early.

      const keyToTest = apiKey?.trim();

      if (!keyToTest) {
        const result: AIConnectionTestResult = {
          success: false,
          message: "No API key provided for testing.",
        };
        setLastResult(result);
        onResult?.(result);
        setIsTesting(false);
        return;
      }

      const res = await fetch("/api/ai/gemini/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: keyToTest,
          model: model || undefined,
        }),
      });

      const data: AIConnectionTestResult = await res.json().catch(() => ({
        success: false,
        message: "Invalid response from server.",
      }));

      setLastResult(data);
      onResult?.(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to reach the test endpoint.";
      const result: AIConnectionTestResult = {
        success: false,
        message,
      };
      setLastResult(result);
      onResult?.(result);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className={className}>
      <Button
        onClick={handleTest}
        disabled={disabled || isTesting || !apiKey?.trim()}
        variant="outline"
        className="gap-2"
      >
        {isTesting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Testing...
          </>
        ) : (
          "Test Connection"
        )}
      </Button>

      {lastResult && (
        <div
          className={`mt-2 flex items-start gap-2 text-sm ${
            lastResult.success ? "text-emerald-700" : "text-red-700"
          }`}
        >
          {lastResult.success ? (
            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          )}
          <span>{lastResult.message || (lastResult.success ? "Success" : "Failed")}</span>
        </div>
      )}
    </div>
  );
}
