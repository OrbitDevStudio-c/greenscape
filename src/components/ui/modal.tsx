"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label: string;
  children: ReactNode;
  size?: "md" | "lg" | "full";
  /** Dark surface (e.g. image viewer). */
  tone?: "light" | "dark";
}

/**
 * Accessible modal on the native <dialog>: focus trap, Escape to close,
 * inert page behind, click-outside to close, scroll lock.
 * Renders as a bottom sheet on phones and a centred panel on larger screens.
 */
export function Modal({ open, onClose, label, children, size = "lg", tone = "light" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const dark = tone === "dark";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-tone={dark ? "dark" : "light"}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-panel p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm",
        "sm:m-auto sm:max-h-[88dvh] sm:rounded-panel",
        size === "md" && "sm:max-w-xl",
        size === "lg" && "sm:max-w-4xl",
        size === "full" && "sm:max-w-6xl",
        dark ? "bg-ink text-beige" : "bg-beige text-ink",
      )}
    >
      {open ? (
        <div className="animate-rise-in relative max-h-[92dvh] overflow-y-auto overscroll-contain sm:max-h-[88dvh]">
          {/* Zero-height sticky bar keeps the close button visible without affecting layout */}
          <div className="sticky top-0 z-20 h-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              autoFocus
              className={cn(
                "absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full shadow-soft backdrop-blur-md transition-colors",
                dark ? "bg-beige/15 text-beige hover:bg-beige hover:text-ink" : "bg-white/85 text-ink hover:bg-ink hover:text-beige",
              )}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
