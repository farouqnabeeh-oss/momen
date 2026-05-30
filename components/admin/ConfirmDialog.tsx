'use strict';
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Loader2 } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isSaving?: boolean;
}

export default function ConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  isSaving = false 
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-sm bg-dark-gray border border-red-500/20 p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10 flex flex-col gap-6"
          >
            {/* Header / Warning Icon */}
            <div className="flex items-center gap-3.5 border-b border-gold/10 pb-4">
              <div className="p-2 bg-red-500/10 border border-red-500/20 text-red-500">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground font-light tracking-wide">
                  {title}
                </h3>
                <span className="font-mono text-[8px] tracking-widest text-red-500 uppercase">
                  Action Required
                </span>
              </div>
            </div>

            {/* Text Message */}
            <p className="font-sans text-xs text-foreground/75 leading-relaxed font-light tracking-wide">
              {message}
            </p>

            {/* Action Buttons Row */}
            <div className="flex gap-4">
              <button
                type="button"
                disabled={isSaving}
                onClick={onClose}
                className="flex-1 bg-transparent hover:bg-white/5 border border-gold/20 hover:border-gold font-mono text-[10px] tracking-widest uppercase py-3 transition-colors duration-300 rounded-none text-foreground/80 hover:text-foreground disabled:opacity-40"
              >
                {cancelText}
              </button>
              
              <button
                type="button"
                disabled={isSaving}
                onClick={onConfirm}
                className="flex-1 bg-red-500/80 hover:bg-red-500 text-background border border-red-500 font-mono text-[10px] tracking-widest uppercase py-3 transition-colors duration-300 rounded-none font-bold disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{confirmText}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
