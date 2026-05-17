'use strict';
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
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

          {/* Modal Content Box */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="w-full max-w-lg bg-dark-gray border border-gold/20 p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10 flex flex-col gap-6"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-gold/10 pb-4">
              <h3 className="font-serif text-xl md:text-2xl text-foreground font-light tracking-wide">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 border border-gold/10 hover:border-gold text-gold/60 hover:text-gold transition-all duration-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <div className="max-h-[70vh] overflow-y-auto pr-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
