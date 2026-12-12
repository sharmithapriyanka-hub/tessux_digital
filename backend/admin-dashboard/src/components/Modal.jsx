import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#242820]/50 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${maxWidth} rounded-3xl bg-white border border-[#E9ECE7] shadow-2xl overflow-hidden my-8`}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E9ECE7] bg-[#F7F8F4]">
              <div>
                <h3 className="text-lg font-bold text-[#242820]">{title}</h3>
                {subtitle && <p className="text-xs text-[#242820]/60 mt-0.5">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white border border-[#E9ECE7] flex items-center justify-center text-[#242820]/65 hover:text-[#7651D6] hover:border-[#7651D6] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 max-h-[78vh] overflow-y-auto">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
