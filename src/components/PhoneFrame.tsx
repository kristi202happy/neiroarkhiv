import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Wifi, Signal } from 'lucide-react';
import type { ToastMessage } from '../types';

interface PhoneFrameProps {
  children: React.ReactNode;
  bottomNav: React.ReactNode;
  overlay?: React.ReactNode;
  toast: ToastMessage | null;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  bottomNav,
  overlay,
  toast,
}) => {
  return (
    <div className="relative flex items-center justify-center w-full sm:w-auto">
      {/* Side hardware buttons on desktop */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[3px] top-[128px] w-[3px] h-[28px] rounded-l-sm bg-[#1B2B4A]"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[3px] top-[174px] w-[3px] h-[52px] rounded-l-sm bg-[#1B2B4A]"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -left-[3px] top-[238px] w-[3px] h-[52px] rounded-l-sm bg-[#1B2B4A]"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -right-[3px] top-[192px] w-[3px] h-[76px] rounded-r-sm bg-[#1B2B4A]"
      />

      {/* Outer chassis */}
      <div
        className="
          relative w-full h-[100dvh]
          sm:w-[398px] sm:h-[min(836px,calc(100dvh-28px))] sm:min-h-[660px]
          sm:rounded-[50px] sm:p-[10px]
          sm:bg-gradient-to-b sm:from-[#1B2A47] sm:via-[#0D172B] sm:to-[#0A1222]
          sm:shadow-[0_30px_80px_-18px_rgba(10,21,43,0.42),0_8px_24px_-6px_rgba(15,31,64,0.22),inset_0_1px_1px_rgba(255,255,255,0.22)]
          flex flex-col
        "
      >
        {/* Inner display */}
        <div
          className="
            relative flex-1 flex flex-col overflow-hidden
            bg-[#F5F7FB] text-[#0F1F40]
            sm:rounded-[41px] sm:ring-1 sm:ring-black/40
          "
        >
          {/* Status bar */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-3 pb-2 bg-white/92 backdrop-blur-md shrink-0 select-none">
            <span className="text-[13px] font-bold tracking-tight text-[#0F1F40] tabular-nums">
              09:41
            </span>

            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center justify-end pr-2.5 w-[104px] h-[25px] rounded-full bg-[#0A1222]"
            >
              <span className="w-[8px] h-[8px] rounded-full bg-[#17284A] ring-1 ring-[#2B467C]/50" />
            </div>

            <div className="flex items-center gap-1.5 text-[#0F1F40]">
              <Signal className="w-3.5 h-3.5 stroke-[2.3]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.3]" />
              <div className="flex items-center gap-[1.5px]">
                <div className="w-[21px] h-[11px] rounded-[3.5px] border-[1.4px] border-[#0F1F40]/85 p-[1.5px] flex items-center">
                  <div className="w-[84%] h-full rounded-[1.5px] bg-[#0F1F40]" />
                </div>
                <div className="w-[1.8px] h-[4.5px] rounded-r-full bg-[#0F1F40]/70" />
              </div>
            </div>
          </div>

          {/* Floating in-phone toast */}
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute top-[52px] left-4 right-4 z-50 flex justify-center pointer-events-none"
              >
                <div
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[12.5px] font-semibold shadow-lg backdrop-blur-md ${
                    toast.tone === 'emerald'
                      ? 'bg-[#0B7A4B] text-white'
                      : toast.tone === 'cobalt'
                        ? 'bg-[#1E5EFF] text-white'
                        : 'bg-[#0F1F40] text-white'
                  }`}
                >
                  {toast.tone === 'emerald' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">{toast.text}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active screen viewport */}
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
            {children}
          </div>

          {/* Bottom navigation */}
          <div className="relative z-20 shrink-0 bg-white/95 backdrop-blur-md border-t border-[#E3E9F4]">
            {bottomNav}
            <div className="flex justify-center pt-1 pb-2 bg-white">
              <div className="w-[116px] h-[4px] rounded-full bg-[#0F1F40]/18" />
            </div>
          </div>

          {/* In-phone modal sheets overlay */}
          {overlay}
        </div>
      </div>
    </div>
  );
};
