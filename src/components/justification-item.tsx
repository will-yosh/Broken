"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconCheckmark1, IconCrossSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DismissState = "accepted" | "rejected" | false;

interface JustificationItemProps {
  authorName: string;
  action: string;
  timestamp: string;
  change: string;
  justification: string;
  avatarSrc?: string;
  expanded?: boolean;
  defaultExpanded?: boolean;
  dismissing?: DismissState;
  selected?: boolean;
  onSelect?: () => void;
  onToggle?: () => void;
  onAccept?: () => void;
  onReject?: () => void;
  onUndo?: () => void;
  className?: string;
}

export function JustificationItem({
  authorName,
  action,
  timestamp,
  change,
  justification,
  avatarSrc = "/harvey-glyph.svg",
  expanded: controlledExpanded,
  defaultExpanded = true,
  dismissing = false,
  selected = false,
  onSelect,
  onToggle,
  onAccept,
  onReject,
  onUndo,
  className,
}: JustificationItemProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? internalExpanded;

  const toggle = () => {
    onToggle?.();
    if (controlledExpanded === undefined) {
      setInternalExpanded((prev) => !prev);
    }
  };

  return (
    <motion.div
      layout
      onClick={onSelect}
      className={cn(
        "flex flex-col items-start justify-center rounded-md border px-xl py-lg overflow-hidden transition-[box-shadow,border-color,background-color] duration-200 cursor-pointer",
        selected
          ? "bg-white border-transparent shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_8px_0px_rgba(0,0,0,0.1)]"
          : "bg-white/20 border-border-primary",
        className
      )}
    >
      {/* Header */}
      <motion.div
        layout="position"
        className="flex w-full items-center justify-between cursor-pointer"
        onClick={(e) => { e.stopPropagation(); toggle(); }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {dismissing ? (
            <motion.div
              key="dismiss"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                y: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.025 },
                opacity: { duration: 0.15, delay: 0.025 },
              }}
              className="flex w-full h-4 items-center justify-between"
            >
              <div className="flex items-center gap-xs">
                {dismissing === "accepted" ? (
                  <IconCheckmark1 className="size-4 shrink-0 text-[#065F46]" />
                ) : (
                  <IconCrossSmall className="size-4 shrink-0 text-[#9F1239]" />
                )}
                <span className="font-medium text-xs leading-4 text-text-primary">
                  {dismissing === "accepted" ? "Accepted" : "Rejected"}
                </span>
              </div>
              {onUndo && (
                <button
                  onClick={(e) => { e.stopPropagation(); onUndo(); }}
                  className="font-medium text-xs leading-4 text-text-primary hover:bg-[#322100]/[0.08] active:bg-[#322100]/[0.12] rounded-sm px-md py-xs transition-colors"
                >
                  Undo
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="normal"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-1 items-center justify-between min-w-0"
            >
              <div className="flex flex-1 items-center gap-xs pr-5 min-w-0">
                <div className="flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f3f3f1]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarSrc}
                    alt={authorName}
                    className="size-[7px]"
                  />
                </div>
                <p className="truncate text-xs leading-4 min-w-0">
                  <span className="font-medium text-text-primary">
                    {authorName}
                  </span>
                  <AnimatePresence mode="wait">
                    {isExpanded && (
                      <motion.span
                        key="action"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="text-text-muted"
                      >
                        {" "}{action}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </p>
              </div>
              <span className="shrink-0 text-xs leading-4 text-text-muted">
                {timestamp}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
              opacity: { duration: 0.15 },
            }}
            className="w-full"
          >
            {/* Change description */}
            <div className="flex w-full items-center justify-center pb-sm pt-lg">
              <p className="flex-1 text-xs italic leading-4 text-text-secondary min-w-0">
                {change}
              </p>
            </div>

            {/* Justification label */}
            <div>
              <span className="text-xs leading-4 text-text-muted">
                Justification
              </span>
            </div>

            {/* Justification text */}
            <div className="flex w-full items-center justify-center pb-xl">
              <p className="flex-1 text-xs leading-4 text-text-primary min-w-0">
                {justification}
              </p>
            </div>

            {/* Actions */}
            <div className="flex w-full items-start gap-md">
              <Button variant="outline" size="sm" className="flex-1 rounded-sm bg-transparent" onClick={(e) => { e.stopPropagation(); onReject?.(); }}>
                Reject
              </Button>
              <Button variant="default" size="sm" className="flex-1 rounded-sm" onClick={(e) => { e.stopPropagation(); onAccept?.(); }}>
                Accept
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
