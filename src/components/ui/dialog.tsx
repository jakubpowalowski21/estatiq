"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

type DialogPanelProps = {
  title: string;
  description: string;
  children: ReactNode;
  variant?: "sheet" | "gallery";
  onCloseAutoFocus?: React.ComponentProps<typeof Dialog.Content>["onCloseAutoFocus"];
  onKeyDown?: React.ComponentProps<typeof Dialog.Content>["onKeyDown"];
};

export function DialogPanel({ title, description, children, variant, onCloseAutoFocus, onKeyDown }: DialogPanelProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="dialog-overlay" />
      <Dialog.Content className={["dialog-panel", variant ?? ""].join(" ")} onCloseAutoFocus={onCloseAutoFocus} onKeyDown={onKeyDown} data-lenis-prevent>
        <Dialog.Title className={variant === "gallery" ? "sr-only" : "dialog-title"}>{title}</Dialog.Title>
        <Dialog.Description className={variant === "gallery" ? "sr-only" : "dialog-description"}>{description}</Dialog.Description>
        <Dialog.Close className="icon-btn dialog-close" aria-label="Zamknij"><X size={21} /></Dialog.Close>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export { Dialog };
