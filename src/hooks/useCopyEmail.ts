import { useCallback, useEffect, useRef, useState } from "react";

/** Copies text to the clipboard, falling back to opening the mail client when the clipboard is unavailable. */
export function useCopyEmail(email: string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, [email]);

  return { copied, copy };
}
