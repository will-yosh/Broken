"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { IconHomeOpen } from "@central-icons-react/round-filled-radius-2-stroke-2/IconHomeOpen";
import { IconFolder1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconFolder1";
import { IconSettingsSliderHor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSettingsSliderHor";
import { IconCircleQuestionmark } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCircleQuestionmark";
import { IconPlusLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPlusLarge";
import { IconInboxEmpty } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconInboxEmpty";
import { IconToolbox } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconToolbox";
import { IconSquareCursor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareCursor";
import { IconLibrary } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLibrary";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconArrowRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowRight";
import { IconPaperclip1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPaperclip1";
import { IconDotGrid1x3Horizontal } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconDotGrid1x3Horizontal";
import { IconAtom } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAtom";
import { IconMicrophone } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconMicrophone";
import { IconBubbleSparkle } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconBubbleSparkle";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

type ComposerState = "default" | "hover" | "focused" | "typed";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [composerState, setComposerState] = useState<ComposerState>("default");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setComposerState("focused");

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Thanks for your message! I'm a demo assistant, so I can't provide real responses yet. But this is how the chat interface works.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (e.target.value.trim()) {
      setComposerState("typed");
    } else {
      setComposerState("focused");
    }
  };

  const handleFocus = () => {
    if (input.trim()) {
      setComposerState("typed");
    } else {
      setComposerState("focused");
    }
  };

  const handleBlur = () => {
    if (!input.trim()) {
      setComposerState("default");
    }
  };

  const handleMouseEnter = () => {
    if (composerState === "default") {
      setComposerState("hover");
    }
  };

  const handleMouseLeave = () => {
    if (composerState === "hover") {
      setComposerState("default");
    }
  };

  const getShadowClass = () => {
    switch (composerState) {
      case "default":
        return "shadow-[0px_4px_16px_0px_rgba(0,0,0,0.04),0px_2px_8px_0px_rgba(0,0,0,0.04),0px_0px_0px_0.5px_rgba(0,0,0,0.1)]";
      case "hover":
        return "shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04),0px_2px_8px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.1)]";
      case "focused":
      case "typed":
        return "shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04),0px_2px_8px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.3)]";
    }
  };

  const isTyped = composerState === "typed";

  return (
    <div className="flex h-screen overflow-hidden bg-accent">
      {/* Sidebar */}
      <aside className="flex w-[68px] shrink-0 flex-col items-center justify-between py-2.5">
        <div className="flex flex-col items-center gap-4">
          {/* Logo */}
          <div className="flex h-[56px] items-center justify-center">
            <div className="flex size-5 items-center justify-center rounded bg-foreground text-[8px] font-bold text-background">
              WL
            </div>
          </div>

          {/* Create button */}
          <button className="flex size-9 items-center justify-center rounded-md border border-border bg-background hover:bg-black/5">
            <IconPlusLarge size={16} />
          </button>

          {/* Navigation */}
          <nav className="flex flex-col items-center">
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconHomeOpen size={16} className="text-muted-foreground" />
            </button>
            <button className="relative flex size-9 items-center justify-center rounded-md bg-[var(--neutral-200)]">
              <IconInboxEmpty size={16} />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#409DA5]" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconToolbox size={16} className="text-muted-foreground" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconSquareCursor size={16} className="text-muted-foreground" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconClock size={16} className="text-muted-foreground" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconFolder1 size={16} className="text-muted-foreground" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconLibrary size={16} className="text-muted-foreground" />
            </button>
          </nav>
        </div>

        {/* Bottom nav */}
        <div className="flex flex-col items-center gap-1">
          <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
            <IconSettingsSliderHor size={16} className="text-muted-foreground" />
          </button>
          <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
            <IconCircleQuestionmark size={16} className="text-muted-foreground" />
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-h-0 flex-1 gap-2.5 py-2.5 pr-2.5 pl-1">
        {/* Chat history sidebar */}
        <div className="flex w-[280px] shrink-0 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          <header className="flex items-center justify-between px-4 h-14 border-b">
            <span className="text-sm font-medium">Chat History</span>
            <button className="flex size-8 items-center justify-center rounded hover:bg-muted">
              <IconDotGrid1x3Horizontal size={16} />
            </button>
          </header>

          <div className="flex-1 overflow-auto p-2">
            {/* Chat history items */}
            <div className="space-y-1">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md bg-[var(--neutral-200)] text-left">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">New conversation</p>
                  <p className="text-xs text-muted-foreground truncate">Just now</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-muted text-left">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Contract review help</p>
                  <p className="text-xs text-muted-foreground truncate">2 hours ago</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-muted text-left">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Legal research questions</p>
                  <p className="text-xs text-muted-foreground truncate">Yesterday</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-muted text-left">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Document summary</p>
                  <p className="text-xs text-muted-foreground truncate">2 days ago</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Chat pane */}
        <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          {/* Chat header */}
          <header className="flex items-center justify-between px-4 h-14 border-b">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">New conversation</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Share
              </Button>
            </div>
          </header>

          {/* Messages area */}
          <div className="flex-1 overflow-auto">
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-foreground text-background"
                        : "bg-[var(--bg-component)]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Composer Input Area */}
          <div className="p-4 pb-6">
            <div className="max-w-3xl mx-auto">
              <div
                className={`bg-[var(--bg-subtle,#f7f6f4)] rounded-2xl overflow-hidden transition-shadow duration-200 ${getShadowClass()}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {/* Text input area */}
                <div className="px-6 pt-5 pb-1">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask Harvey anything. Type @ to add sources."
                    rows={1}
                    className="w-full resize-none bg-transparent text-base outline-none placeholder:text-[#848079] text-foreground leading-6"
                    style={{ minHeight: "24px", maxHeight: "120px" }}
                  />
                </div>

                {/* Bottom toolbar */}
                <div className="flex items-center justify-between px-3 pb-3">
                  {/* Left side buttons */}
                  <div className="flex items-center">
                    <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                      <IconPaperclip1 size={16} />
                      <span className="text-sm font-medium">Files</span>
                    </button>
                    <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                      <IconLibrary size={16} />
                      <span className="text-sm font-medium">Sources</span>
                    </button>
                    {isTyped && (
                      <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                        <IconBubbleSparkle size={16} />
                        <span className="text-sm font-medium">Improve</span>
                      </button>
                    )}
                  </div>

                  {/* Right side buttons */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                        <IconAtom size={16} className="text-foreground" />
                      </button>
                      <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                        <IconSettingsSliderHor size={16} className="text-foreground" />
                      </button>
                    </div>

                    {isTyped ? (
                      <button
                        onClick={handleSend}
                        className="flex size-8 items-center justify-center rounded-md bg-foreground text-background hover:bg-foreground/90"
                      >
                        <IconArrowRight size={16} />
                      </button>
                    ) : (
                      <>
                        <div className="w-0.5 h-3 bg-[#e4e1dd]" />
                        <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                          <IconMicrophone size={16} className="text-foreground" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
