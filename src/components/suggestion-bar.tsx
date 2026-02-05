"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Custom SVG icons matching Figma specs exactly
const ChevronLeft = ({ className }: { className?: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
    <path d="M7.75 2.5L4.25 6L7.75 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
    <path d="M4.25 2.5L7.75 6L4.25 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDown = ({ className, size = 12 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className}>
    <path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronUp = ({ className }: { className?: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
    <path d="M2.5 7.75L6 4.25L9.5 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
    <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

interface Suggestion {
  id: string;
  title: string;
  description?: string;
}

interface SuggestionBarProps {
  suggestions: Suggestion[];
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  onAccept?: (suggestion: Suggestion, acceptAll?: boolean) => void;
  onReject?: (suggestion: Suggestion, rejectAll?: boolean) => void;
  onSeeMore?: (suggestion: Suggestion) => void;
  onClose?: () => void;
  className?: string;
}

export function SuggestionBar({
  suggestions,
  currentIndex: controlledIndex,
  onIndexChange,
  onAccept,
  onReject,
  onSeeMore,
  onClose,
  className = "",
}: SuggestionBarProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [direction, setDirection] = useState(0);
  const [isHoveringTitle, setIsHoveringTitle] = useState(false);

  // Support both controlled and uncontrolled modes
  const currentIndex = controlledIndex ?? internalIndex;
  const setCurrentIndex = (index: number) => {
    setInternalIndex(index);
    onIndexChange?.(index);
  };

  const currentSuggestion = suggestions[currentIndex];
  const totalSuggestions = suggestions.length;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentIndex < totalSuggestions - 1) {
      setDirection(1);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  const handleAccept = () => {
    onAccept?.(currentSuggestion);
  };

  const handleReject = () => {
    onReject?.(currentSuggestion);
  };

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      onSeeMore?.(currentSuggestion);
    }
  };

  // Text slide animation variants
  const textVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 12 : -12,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      y: direction > 0 ? -12 : 12,
      opacity: 0,
    }),
  };

  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        height: isExpanded ? 150 : 40,
      }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className={`group/bar bg-[#1a1917] rounded-lg w-[680px] font-sans overflow-hidden ${className}`}
      style={{ position: 'relative' }}
    >
      {/* Expandable content area - only visible when expanded */}
      <motion.div
        animate={{ 
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        className="overflow-hidden"
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 40,
          pointerEvents: isExpanded ? "auto" : "none" 
        }}
      >
        <div className="px-4 pt-3 pb-3">
          {/* Title */}
          <p className="text-sm leading-5 font-medium text-[#f7f6f4] mb-1.5">
            {currentSuggestion.title}
          </p>
          
          {/* Description */}
          <p className="text-sm leading-5 text-[#e4e1dd]">
            {currentSuggestion.description || "The forecast shows Friday morning getting the highest rating with the biggest, most powerful swell arriving—waves around 3.5m (11ft) with a 16-second period and nearly 5,700 kJ of wave energy. That's a substantial west swell"}
          </p>
        </div>

        {/* Divider */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: '#33312c' }} />
      </motion.div>

      {/* Bottom bar - absolutely positioned at bottom, never moves */}
      <div 
        className="flex items-center p-2"
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40 }}
      >
        {/* Gradient scrim - fixed position, shown on hover */}
        <motion.div 
          className="absolute h-[40px] w-[368px] pointer-events-none z-10"
          style={{
            left: 110,
            top: 0,
            background: 'linear-gradient(to right, rgba(26,25,23,0) 5%, #1a1917 75%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: isHoveringTitle ? 1 : 0,
          }}
          transition={{ 
            duration: 0.2, 
            ease: [0.4, 0, 0.2, 1],
          }}
        />

        {/* Counter with chevrons */}
        <div className="flex items-center justify-center pr-[2px] shrink-0">
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className="flex items-center justify-center size-6 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
            aria-label="Previous suggestion"
          >
            <ChevronUp className="text-[#f7f6f4]" />
          </button>

          {/* Number range */}
          <div className="flex items-center shrink-0">
            <div className="flex items-center justify-center pl-[2px] pr-[4px]">
              <span className="text-sm leading-5 text-[#f7f6f4] text-center w-[26px] tabular-nums select-none">
                {currentIndex + 1}
              </span>
            </div>
            <span className="text-sm leading-5 text-[#f7f6f4] text-center select-none">
              of
            </span>
            <div className="flex items-center justify-center pl-[4px] pr-[2px]">
              <span className="text-sm leading-5 text-[#f7f6f4] text-center w-[26px] tabular-nums select-none">
                {totalSuggestions}
              </span>
            </div>
          </div>

          <button
            onClick={goToNext}
            disabled={currentIndex === totalSuggestions - 1}
            className="flex items-center justify-center size-6 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
            aria-label="Next suggestion"
          >
            <ChevronDown className="text-[#f7f6f4]" />
          </button>
        </div>

        {/* Divider - only when collapsed, animates with title */}
        <AnimatePresence>
          {!isExpanded && (
            <motion.div 
              className="flex items-center self-stretch px-1 shrink-0"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="w-px h-6 bg-[#33312c] rounded-sm" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Title section wrapper - hover target for scrim and button */}
        <div 
          className="group/title relative flex items-center flex-1 min-w-0 h-full -my-2 py-2"
          onMouseEnter={() => setIsHoveringTitle(true)}
          onMouseLeave={() => setIsHoveringTitle(false)}
        >
          {/* Title text area */}
          <div className="relative flex items-center pl-[10px] flex-1 min-w-0 h-full">
            {/* Text container - only when collapsed */}
            <AnimatePresence>
              {!isExpanded && (
                <motion.div 
                  className="relative z-0 flex-1 min-w-0 w-full h-[40px] flex items-center mr-[-60px] overflow-hidden"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                >
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    <motion.p
                      key={currentSuggestion.id}
                      custom={direction}
                      variants={textVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                      className="text-sm leading-5 text-[#f7f6f4] truncate"
                    >
                      {currentSuggestion.title}
                    </motion.p>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Spacer when expanded */}
            {isExpanded && <div className="flex-1" />}
          </div>

          {/* See more / See less button */}
          <button
            onClick={handleToggleExpand}
            className="relative z-20 flex items-center justify-center w-[67px] py-1 bg-[#1a1917] rounded-md hover:bg-[#2a2826] active:bg-[#3a3836] shrink-0 transition-opacity duration-200 ease-out ml-2"
            style={{ opacity: isExpanded || isHoveringTitle ? 1 : 0 }}
          >
            <span className="text-xs leading-4 font-medium text-[#f7f6f4]">
              {isExpanded ? "See less" : "See more"}
            </span>
          </button>
        </div>

        {/* Right section - Action buttons */}
        <div className="flex items-center gap-1.5 px-1.5 shrink-0">
          {/* Reject split button */}
          <div className="flex items-center bg-[#1a1917] border border-[#33312c] rounded-md overflow-hidden">
            <button
              onClick={handleReject}
              className="flex items-center pl-2.5 pr-2 py-1 hover:bg-white/5 active:bg-white/10 transition-colors"
            >
              <span className="text-xs leading-4 font-medium text-white">
                Reject
              </span>
            </button>
            <button 
              className="flex items-center border-l border-[#33312c] px-[5px] py-1.5 hover:bg-white/5 active:bg-white/10 transition-colors"
              aria-label="More reject options"
            >
              <ChevronDown size={12} className="text-white" />
            </button>
          </div>

          {/* Accept split button */}
          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <button
              onClick={handleAccept}
              className="flex items-center pl-2.5 pr-2 py-1 hover:bg-[#f7f6f4] active:bg-[#efedea] transition-colors"
            >
              <span className="text-xs leading-4 font-medium text-[#1a1917]">
                Accept
              </span>
            </button>
            <button 
              className="flex items-center border-l border-[#e4e1dd] px-[5px] py-1.5 hover:bg-[#f7f6f4] active:bg-[#efedea] transition-colors"
              aria-label="More accept options"
            >
              <ChevronDown size={12} className="text-[#1a1917]" />
            </button>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="flex items-center justify-center size-6 rounded hover:bg-white/10 active:bg-white/15 transition-colors shrink-0"
          aria-label="Dismiss suggestion"
        >
          <CloseIcon className="text-[#f7f6f4]" />
        </button>
      </div>
    </motion.div>
  );
}
