import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AmbientGlow } from './AmbientGlow';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { toast, dismissToast } = useCart();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E5] text-[#25251F] relative overflow-x-clip">
      <AmbientGlow />
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />

      {/* Cart & Wishlist Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#193B2B] text-[#F7F1E5] rounded-xl px-4 py-3.5 shadow-xl border border-[#C49A45]/40 flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#C49A45] shrink-0" />
          <div className="text-sm leading-snug">
            <p className="font-medium">{toast.title}</p>
            <p className="text-xs text-[#F7F1E5]/80 mt-0.5">
              {toast.subtitle}
              {toast.actionTo && toast.actionLabel && (
                <>
                  {' '}
                  ·{' '}
                  <Link
                    to={toast.actionTo}
                    className="text-[#C49A45] underline underline-offset-2 font-medium"
                  >
                    {toast.actionLabel}
                  </Link>
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="p-1 text-[#F7F1E5]/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
