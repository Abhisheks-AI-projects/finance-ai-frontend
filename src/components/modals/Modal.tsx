"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  showCloseButton?: boolean;
  maxWidth?: string;
}

const Modal = ({
  isOpen,
  onClose,
  children,
  showCloseButton = true,
  maxWidth = "820px",
}: ModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end md:items-center justify-center z-50 animate-[fade-in_150ms_ease-out]"
      onClick={handleOverlayClick}
    >
      <div
        className="relative bg-card w-full rounded-t-2xl md:rounded-2xl max-h-[80vh] md:max-h-[92vh] overflow-y-auto animate-[slide-up_200ms_ease-out]"
        style={{ maxWidth, boxShadow: "0 24px 48px rgba(0,0,0,0.12)" }}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 cursor-pointer z-10 w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-black/5 transition-colors"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
};

export default Modal;
