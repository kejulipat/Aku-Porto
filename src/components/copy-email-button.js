"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CopyEmailButton({ email, className = "", children }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard access is unavailable
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>Copied!</span>
        </>
      ) : (
        children || (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copy Email</span>
          </>
        )
      )}
    </button>
  );
}
