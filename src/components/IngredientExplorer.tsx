import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles, X } from 'lucide-react';
import { Product } from '../types';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { SmartImage } from './SmartImage';
import { SpiceBotanicalArt } from './SpiceBotanicalArt';

interface IngredientExplorerProps {
  product: Product;
  onClose?: () => void;
  isModal?: boolean;
}

const ORBIT_POSITIONS = [
  { xClass: 'lg:left-4 lg:top-6', floatOffset: -8, initialRotate: -12 },
  { xClass: 'lg:right-4 lg:top-6', floatOffset: 9, initialRotate: 14 },
  { xClass: 'lg:left-2 lg:top-1/2 lg:-translate-y-1/2', floatOffset: -10, initialRotate: -8 },
  { xClass: 'lg:right-2 lg:top-1/2 lg:-translate-y-1/2', floatOffset: 10, initialRotate: 10 },
  { xClass: 'lg:left-6 lg:bottom-6', floatOffset: -7, initialRotate: 12 },
  { xClass: 'lg:right-6 lg:bottom-6', floatOffset: 8, initialRotate: -10 },
];

export function IngredientExplorer({
  product,
  onClose,
  isModal = false,
}: IngredientExplorerProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const [replayKey, setReplayKey] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const ingredients = product.ingredientShowcase;

  return (
    <div
      key={replayKey}
      className={`relative overflow-hidden rounded-2xl bg-[#1D201B] text-[#F7F1E5] border border-[#C49A45]/30 shadow-2xl ${
        isModal ? 'p-5 sm:p-8' : 'p-5 sm:p-7'
      }`}
    >
      {/* Warm spice dust radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(196,154,69,0.22) 0%, rgba(25,59,43,0.18) 38%, rgba(29,32,27,0.96) 76%)',
        }}
      />

      {/* Header Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F7F1E5]/12">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C49A45]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Animated Spice Breakdown · Demonstration Content</span>
          </p>
          <h3 className="mt-1 font-serif-display text-xl sm:text-2xl font-semibold text-[#F7F1E5]">
            Inside {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F7F1E5]/10 hover:bg-[#F7F1E5]/20 text-xs font-medium text-[#F7F1E5] border border-[#C49A45]/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C49A45]" />
            <span>Replay Animation</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ingredient exploration"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#F7F1E5]/10 hover:bg-[#9D352A] text-[#F7F1E5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Animated Center Stage (Spices orbit & float around the photorealistic packet) */}
      <div className="relative z-10 mt-6 min-h-[380px] sm:min-h-[430px] flex flex-col lg:block items-center justify-center">
        {/* Center Masala Pouch Composition */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-56 sm:w-64 aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#C49A45]/55 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] bg-[#25251F] z-20"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            loading="eager"
            className="w-full h-full"
            label={product.name}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#193B2B]/95 via-[#193B2B]/70 to-transparent px-3 py-2 text-center">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C49A45]">
              THE MASALA ATLAS
            </p>
            <p className="text-xs font-serif-display text-[#F7F1E5] truncate">
              {product.name}
            </p>
          </div>
        </motion.div>

        {/* Orbiting Staggered Spice Ingredients */}
        <div className="mt-6 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:block gap-3.5 w-full">
          {ingredients.slice(0, 6).map((item, idx) => {
            const slot = ORBIT_POSITIONS[idx % ORBIT_POSITIONS.length];
            const isActive = activeIndex === idx;

            return (
              <motion.button
                key={`${item.name}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.6, y: 24, rotate: slot.initialRotate }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, slot.floatOffset, 0],
                        rotate: [0, idx % 2 === 0 ? 2 : -2, 0],
                      }
                }
                transition={{
                  opacity: { duration: 0.45, delay: 0.18 + idx * 0.16 },
                  scale: { type: 'spring', stiffness: 220, damping: 18, delay: 0.18 + idx * 0.16 },
                  y: {
                    duration: 3.6 + idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.4 + idx * 0.2,
                  },
                  rotate: {
                    duration: 4.4 + idx * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.4 + idx * 0.2,
                  },
                }}
                className={`lg:absolute ${slot.xClass} lg:w-60 text-left rounded-xl p-3 border backdrop-blur-md transition-colors cursor-pointer z-30 flex items-center gap-3 ${
                  isActive
                    ? 'bg-[#193B2B]/90 border-[#C49A45] shadow-lg'
                    : 'bg-[#25251F]/85 border-[#F7F1E5]/15 hover:border-[#C49A45]/60'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 border border-[#C49A45]/25"
                  style={{ backgroundColor: `${item.accentHex}24` }}
                >
                  <SpiceBotanicalArt type={item.spiceType} className="w-10 h-10" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#C49A45] font-semibold tabular-nums">
                    Spice 0{idx + 1}
                  </p>
                  <p className="font-serif-display text-sm font-semibold text-[#F7F1E5] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#F7F1E5]/75 line-clamp-2 leading-snug mt-0.5">
                    {item.role}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selected Ingredient Spotlight & Demonstration Disclaimer */}
      <div className="relative z-10 mt-5 pt-4 border-t border-[#F7F1E5]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C49A45] shrink-0" />
          <p className="text-[#F7F1E5]/90">
            <strong className="text-[#C49A45]">
              {ingredients[activeIndex]?.name}:
            </strong>{' '}
            {ingredients[activeIndex]?.role}
          </p>
        </div>
        <p className="text-[#F7F1E5]/60 shrink-0">
          Illustrative spice blend demonstration content only.
        </p>
      </div>
    </div>
  );
}
