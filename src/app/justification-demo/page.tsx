"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { JustificationItem } from "@/components/justification-item";

type DismissState = "accepted" | "rejected" | false;

const initialItems = [
  { id: "1", authorName: "Harvey", action: "made an edit", timestamp: "1:00pm", change: "Changed opening sentence", justification: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent mi tortor, condimentum sit amet tellus ut, rhoncus fermentum leo. Fusce id volutpat risus." },
  { id: "2", authorName: "Harvey", action: "made an edit", timestamp: "12:45pm", change: "Revised paragraph structure", justification: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium." },
  { id: "3", authorName: "Harvey", action: "made an edit", timestamp: "12:30pm", change: "Added reference to Smith v. Jones", justification: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores." },
  { id: "4", authorName: "Harvey", action: "made an edit", timestamp: "12:15pm", change: "Strengthened conclusion", justification: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam." },
  { id: "5", authorName: "Harvey", action: "made an edit", timestamp: "12:00pm", change: "Removed redundant clause", justification: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur." },
  { id: "6", authorName: "Harvey", action: "made an edit", timestamp: "11:45am", change: "Clarified legal terminology", justification: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum." },
  { id: "7", authorName: "Harvey", action: "made an edit", timestamp: "11:30am", change: "Added statutory reference", justification: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus." },
  { id: "8", authorName: "Harvey", action: "made an edit", timestamp: "11:15am", change: "Reworded key argument", justification: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet." },
  { id: "9", authorName: "Harvey", action: "made an edit", timestamp: "11:00am", change: "Fixed formatting issues", justification: "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores." },
  { id: "10", authorName: "Harvey", action: "made an edit", timestamp: "10:45am", change: "Added executive summary", justification: "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis." },
];

export default function JustificationDemoPage() {
  const [items, setItems] = useState(initialItems);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(initialItems.map((item) => item.id))
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dismissing, setDismissing] = useState<{ id: string; state: DismissState } | null>(null);
  const dismissTimers = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const handleDismiss = useCallback((id: string, state: "accepted" | "rejected") => {
    setExpandedIds((prev) => { const next = new Set(prev); next.delete(id); return next; });
    setDismissing({ id, state });

    const timer = setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setDismissing(null);
      dismissTimers.current.delete(id);
    }, 2000);

    dismissTimers.current.set(id, timer);
  }, []);

  const handleUndo = useCallback((id: string) => {
    // Cancel the pending removal
    const timer = dismissTimers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      dismissTimers.current.delete(id);
    }

    // Restore to expanded state
    setDismissing(null);
    setExpandedIds((prev) => new Set(prev).add(id));
  }, []);

  return (
    <div className="flex min-h-screen items-start justify-center bg-bg-accent p-8">
      <div className="flex flex-col gap-md w-[320px]">
        <LayoutGroup>
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.2 } }}
              >
                <JustificationItem
                  expanded={expandedIds.has(item.id) && dismissing?.id !== item.id}
                  selected={selectedId === item.id}
                  onSelect={() => {
                    if (selectedId === item.id) {
                      setSelectedId(null);
                    } else {
                      setSelectedId(item.id);
                      if (!expandedIds.has(item.id)) {
                        setExpandedIds((prev) => new Set(prev).add(item.id));
                      }
                    }
                  }}
                  dismissing={dismissing?.id === item.id ? dismissing.state : false}
                  onToggle={() => {
                    const wasExpanded = expandedIds.has(item.id);
                    setExpandedIds((prev) => {
                      const next = new Set(prev);
                      if (next.has(item.id)) next.delete(item.id);
                      else next.add(item.id);
                      return next;
                    });
                    if (!wasExpanded) setSelectedId(item.id);
                    else if (selectedId === item.id) setSelectedId(null);
                  }}
                  onAccept={() => handleDismiss(item.id, "accepted")}
                  onReject={() => handleDismiss(item.id, "rejected")}
                  onUndo={dismissing?.id === item.id ? () => handleUndo(item.id) : undefined}
                  {...item}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </div>
  );
}
