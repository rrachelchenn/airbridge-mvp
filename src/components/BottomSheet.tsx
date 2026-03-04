import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

type BottomSheetProps = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export function BottomSheet({ open, title, onClose, children }: BottomSheetProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-40 bg-black/50 touch-target"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[375px] rounded-t-3xl bg-slate-900/95 backdrop-blur border border-slate-700/60 shadow-soft"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          >
            <div className="px-4 pt-3 pb-2">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-700/80" />
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-50">{title}</h2>
                  <p className="mt-1 text-xs text-slate-300">
                    Choose the tier that matches your risk appetite.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="touch-target rounded-xl px-3 text-sm font-medium text-slate-200 hover:bg-white/5 active:bg-white/10"
                >
                  Done
                </button>
              </div>
            </div>
            <div className="max-h-[55vh] overflow-y-auto px-4 pb-6">{children}</div>
          </motion.section>
        </>
      ) : null}
    </AnimatePresence>
  )
}

