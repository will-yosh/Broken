"use client";

import { useState, useRef, useEffect } from "react";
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
import { IconStopCircle } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStopCircle";
import { IconGlobe } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconGlobe";
import { IconArrowUndoUp } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowUndoUp";
import { IconArrowRedoDown } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowRedoDown";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

type ComposerState = "default" | "hover" | "focused" | "typed";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [composerState, setComposerState] = useState<ComposerState>("default");
  const [isLoading, setIsLoading] = useState(false);
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setComposerState("default");
    setIsLoading(true);

    // Create assistant message placeholder
    const assistantMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: assistantMessageId, role: "assistant", content: "" },
    ]);

    try {
      abortControllerRef.current = new AbortController();

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          webSearch: webSearchEnabled,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMessageId
                ? { ...m, content: m.content + text }
                : m
            )
          );
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        // User cancelled the request
        return;
      }
      console.error("Error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMessageId
            ? { ...m, content: "Sorry, something went wrong. Please try again." }
            : m
        )
      );
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
    }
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

    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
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
    <TooltipProvider delayDuration={300}>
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
            <span className="text-sm font-medium">Chat history</span>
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
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-[400px] text-center">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-foreground text-background text-lg font-bold mb-4">
                    AI
                  </div>
                  <h2 className="text-xl font-semibold mb-2">How can I help you today?</h2>
                  <p className="text-muted-foreground text-sm max-w-md">
                    Ask me anything - I can help with writing, analysis, coding, research, and much more.
                  </p>
                  <span className="mt-8 text-xs text-muted-foreground/50 tracking-wide">Placeholder area</span>
                </div>
              )}
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background text-xs font-bold mr-3 mt-1">
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] ${
                      message.role === "user"
                        ? "rounded-2xl bg-foreground text-background px-4 py-3"
                        : "pt-1"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                      {isLoading && message.role === "assistant" && !message.content && (
                        <span className="inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse" />
                          <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse [animation-delay:0.4s]" />
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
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
                    disabled={isLoading}
                    className="w-full resize-none bg-transparent text-base outline-none placeholder:text-[#848079] text-foreground leading-6 disabled:opacity-50"
                    style={{ minHeight: "24px", maxHeight: "200px" }}
                  />
                </div>

                {/* Bottom toolbar */}
                <div className="flex items-center justify-between px-3 pb-3">
                  {/* Left side buttons */}
                  <div className="flex items-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5 text-[#524f49]">
                          <IconArrowUndoUp size={16} />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Undo</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5 text-[#524f49]">
                          <IconArrowRedoDown size={16} />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Redo</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                          <IconPaperclip1 size={16} />
                          <span className="text-sm font-medium">Files</span>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Attach files</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                          <IconLibrary size={16} />
                          <span className="text-sm font-medium">Sources</span>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Add sources</TooltipContent>
                    </Tooltip>
                    {isTyped && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="flex items-center gap-1 h-8 px-2 pr-3 rounded-lg hover:bg-black/5 text-[#524f49]">
                            <IconBubbleSparkle size={16} />
                            <span className="text-sm font-medium">Improve</span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Improve prompt</TooltipContent>
                      </Tooltip>
                    )}
                  </div>

                  {/* Right side buttons */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {/* Web Search Toggle */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setWebSearchEnabled(!webSearchEnabled)}
                            className={`flex size-8 items-center justify-center rounded-md transition-colors ${
                              webSearchEnabled
                                ? "bg-blue-100 text-blue-600"
                                : "hover:bg-black/5 text-foreground"
                            }`}
                          >
                            <IconGlobe size={16} />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {webSearchEnabled ? "Disable web search" : "Enable web search"}
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                            <IconAtom size={16} className="text-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Model</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                            <IconSettingsSliderHor size={16} className="text-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Settings</TooltipContent>
                      </Tooltip>
                    </div>

                    {isLoading ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={handleStop}
                            className="flex size-8 items-center justify-center rounded-md bg-foreground text-background hover:bg-foreground/90"
                          >
                            <IconStopCircle size={16} />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Stop</TooltipContent>
                      </Tooltip>
                    ) : isTyped ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={handleSend}
                            className="flex size-8 items-center justify-center rounded-md bg-foreground text-background hover:bg-foreground/90"
                          >
                            <IconArrowRight size={16} />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Send</TooltipContent>
                      </Tooltip>
                    ) : (
                      <>
                        <div className="w-0.5 h-3 bg-[#c5c2be]" />
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="flex size-8 items-center justify-center rounded-md hover:bg-black/5">
                              <IconMicrophone size={16} className="text-foreground" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>Voice input</TooltipContent>
                        </Tooltip>
                      </>
                    )}
                  </div>
                </div>

                {/* Web search indicator */}
                {webSearchEnabled && (
                  <div className="px-4 pb-3 -mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-blue-600">
                      <IconGlobe size={12} />
                      <span>Web search enabled - responses will include live internet results</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </TooltipProvider>
  );
}
