"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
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
import { IconArrowLeft } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowLeft";
import { IconPencil } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPencil";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconSquareBehindSquare1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareBehindSquare1";
import { IconArrowRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowRight";
import { IconMicrophone } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconMicrophone";
import { IconPaperclip1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPaperclip1";
import { IconCourt } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCourt";
import { IconAtom } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAtom";
import { IconArrowOutOfBox } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowOutOfBox";
import { IconFolderPaper } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconFolderPaper";
import { IconCrossSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossSmall";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Figma icon assets
const iconPdf = "https://www.figma.com/api/mcp/asset/ed4f25f3-a4d9-4588-b922-ab5bc03b69c6";
const iconDoc = "https://www.figma.com/api/mcp/asset/fbfebeab-a971-46f9-be47-d176859728c7";
const iconSpreadsheet = "https://www.figma.com/api/mcp/asset/d2762b7c-bf2a-46b8-b27f-94e2dece37dd";
const iconImanage = "https://www.figma.com/api/mcp/asset/3d83c1e5-40fe-421b-b289-f7d1ab5bda98";

interface AttachedFile {
  id: string;
  name: string;
  type: "docx" | "xlsx" | "pdf";
  size: string;
}

interface ThinkingStep {
  id: string;
  title: string;
  description?: string;
  status: "completed" | "in-progress" | "pending";
  details?: {
    type: "file" | "terms" | "sources" | "text";
    content: string[] | string;
  };
}

export default function ChatThread() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [threadName, setThreadName] = useState("New conversation");
  const [isEditingThreadName, setIsEditingThreadName] = useState(false);
  const threadNameInputRef = useRef<HTMLInputElement>(null);
  const [composerFiles, setComposerFiles] = useState<AttachedFile[]>([]);
  const [isThinking, setIsThinking] = useState(true);
  const [thinkingExpanded, setThinkingExpanded] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [thinkingSteps, setThinkingSteps] = useState<ThinkingStep[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const getFileIcon = (type: "docx" | "xlsx" | "pdf") => {
    switch (type) {
      case "docx": return iconDoc;
      case "xlsx": return iconSpreadsheet;
      case "pdf": return iconPdf;
    }
  };

  const addComposerFile = (file: AttachedFile) => {
    if (!composerFiles.find(f => f.id === file.id)) {
      setComposerFiles(prev => [...prev, file]);
    }
  };

  const removeComposerFile = (fileId: string) => {
    setComposerFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const hasComposerContent = inputValue.trim().length > 0 || composerFiles.length > 0;

  // Generate thinking steps based on query and files
  const generateThinkingSteps = (userQuery: string, files: AttachedFile[]): ThinkingStep[] => {
    const steps: ThinkingStep[] = [];
    
    // Step 1: Assessing query
    steps.push({
      id: "1",
      title: "Assessing query",
      description: `I will analyze the request${files.length > 0 ? " and review the attached documents" : ""}. I'll identify the key requirements and determine the best approach to provide a comprehensive response.`,
      status: "pending",
    });

    // Step 2: Review files if any
    if (files.length > 0) {
      steps.push({
        id: "2",
        title: "Reviewing attached files",
        status: "pending",
        details: {
          type: "file",
          content: files.map(f => f.name),
        },
      });

      // Step 3: Extract key terms
      const terms = extractKeyTerms(userQuery, files);
      steps.push({
        id: "3",
        title: "Checking for terms in attached files",
        status: "pending",
        details: {
          type: "terms",
          content: terms,
        },
      });
    }

    // Step 4: Analyzing knowledge sources
    steps.push({
      id: files.length > 0 ? "4" : "2",
      title: "Analyzing knowledge sources",
      description: `Searching internal knowledge base for relevant information about ${extractTopics(userQuery).join(", ")}.`,
      status: "pending",
    });

    // Step 5: Synthesizing response
    steps.push({
      id: files.length > 0 ? "5" : "3",
      title: "Synthesizing information",
      description: generateSynthesisDescription(userQuery, files),
      status: "pending",
    });

    // Step 6: Preparing response
    steps.push({
      id: files.length > 0 ? "6" : "4",
      title: "Preparing response",
      status: "pending",
    });

    return steps;
  };

  const extractKeyTerms = (query: string, files: AttachedFile[]): string[] => {
    // Mock term extraction based on query and file types
    const baseTerms = ["contract", "agreement", "terms", "obligations"];
    const queryTerms = query.toLowerCase().split(" ").filter(w => w.length > 4).slice(0, 3);
    
    if (files.some(f => f.type === "xlsx")) {
      baseTerms.push("financials", "data", "analysis");
    }
    if (files.some(f => f.type === "pdf")) {
      baseTerms.push("provisions", "clauses", "compliance");
    }
    
    return [...new Set([...queryTerms, ...baseTerms])].slice(0, 6);
  };

  const extractTopics = (query: string): string[] => {
    const words = query.split(" ").filter(w => w.length > 3);
    return words.slice(0, 3).map(w => w.toLowerCase());
  };

  const generateSynthesisDescription = (query: string, files: AttachedFile[]): string => {
    if (files.length > 0) {
      return `Correlating information from ${files.length} attached document${files.length > 1 ? "s" : ""} with the query requirements to formulate a comprehensive response.`;
    }
    return "Organizing the gathered information to provide a clear and actionable response.";
  };

  // Load chat data from sessionStorage
  useEffect(() => {
    const chatDataStr = sessionStorage.getItem("chatData");
    if (chatDataStr) {
      try {
        const chatData = JSON.parse(chatDataStr);
        setQuery(chatData.query || "");
        setAttachedFiles(chatData.files || []);
        
        // Generate and set thinking steps
        const steps = generateThinkingSteps(chatData.query || "", chatData.files || []);
        setThinkingSteps(steps);
      } catch {
        // If no data, use placeholder
        setQuery("Can you help me analyze this?");
      }
    } else {
      setQuery("Can you help me analyze this?");
      setThinkingSteps(generateThinkingSteps("Can you help me analyze this?", []));
    }
  }, []);

  // Focus thread name input when editing
  useEffect(() => {
    if (isEditingThreadName && threadNameInputRef.current) {
      threadNameInputRef.current.focus();
      threadNameInputRef.current.select();
    }
  }, [isEditingThreadName]);

  // Animate through thinking steps
  useEffect(() => {
    if (thinkingSteps.length === 0) return;

    const timer = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev >= thinkingSteps.length - 1) {
          clearInterval(timer);
          // After a brief delay, mark thinking as complete
          setTimeout(() => setIsThinking(false), 1500);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [thinkingSteps.length]);

  // Update step statuses based on current index
  useEffect(() => {
    setThinkingSteps(prev => 
      prev.map((step, idx) => ({
        ...step,
        status: idx < currentStepIndex ? "completed" : idx === currentStepIndex ? "in-progress" : "pending"
      }))
    );
  }, [currentStepIndex]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [thinkingSteps, currentStepIndex]);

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
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => router.push("/")}
                  className="flex size-9 items-center justify-center rounded-md border border-border bg-background hover:bg-black/5"
                >
                  <IconPlusLarge size={16} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">New thread</TooltipContent>
            </Tooltip>

            {/* Navigation */}
            <nav className="flex flex-col items-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button 
                    onClick={() => router.push("/")}
                    className="flex size-9 items-center justify-center rounded-md hover:bg-black/10"
                  >
                    <IconHomeOpen size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Home</TooltipContent>
              </Tooltip>
              <button className="relative flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                <IconInboxEmpty size={16} className="text-muted-foreground" />
              </button>
              <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                <IconToolbox size={16} className="text-muted-foreground" />
              </button>
              <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                <IconSquareCursor size={16} className="text-muted-foreground" />
              </button>
              <button className="flex size-9 items-center justify-center rounded-md bg-[var(--neutral-200)]">
                <IconClock size={16} />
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
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                  <IconSettingsSliderHor size={16} className="text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Settings</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                  <IconCircleQuestionmark size={16} className="text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Help</TooltipContent>
            </Tooltip>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex min-h-0 flex-1 gap-2.5 py-2.5 pr-2.5 pl-1 overflow-hidden">
          <div className="flex flex-1 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
            {/* Header */}
            <header className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => router.push("/")}
                  className="p-2 rounded-md hover:bg-black/5"
                >
                  <IconArrowLeft size={16} />
                </button>
                {isEditingThreadName ? (
                  <input
                    ref={threadNameInputRef}
                    type="text"
                    value={threadName}
                    onChange={(e) => setThreadName(e.target.value)}
                    onBlur={() => {
                      setIsEditingThreadName(false);
                      if (!threadName.trim()) setThreadName("Untitled");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setIsEditingThreadName(false);
                        if (!threadName.trim()) setThreadName("Untitled");
                      }
                      if (e.key === "Escape") {
                        setIsEditingThreadName(false);
                      }
                    }}
                    size={Math.max(threadName.length, 10)}
                    className="text-sm font-medium bg-transparent outline-none ring-1 ring-foreground/50 rounded px-1.5 py-0.5"
                  />
                ) : (
                  <button
                    onClick={() => setIsEditingThreadName(true)}
                    className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-black/5 transition-colors"
                  >
                    <span className="text-sm font-medium">{threadName}</span>
                    <IconPencil size={12} className="text-muted-foreground" />
                  </button>
                )}
              </div>
            </header>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-[732px] mx-auto px-6 py-8">
                {/* User Message */}
                <div className="flex flex-col items-end gap-1 pb-8">
                  {/* Attached files chips */}
                  {attachedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1 justify-end max-w-[500px]">
                      {attachedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-1.5 bg-white border border-[#ecebe9] rounded-md px-2 py-1"
                        >
                          <img src={getFileIcon(file.type)} alt="" className="w-4 h-4" />
                          <span className="text-xs font-medium text-[#524f49] truncate max-w-[200px]">
                            {file.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Message bubble */}
                  <div className="bg-[#f6f5f4] rounded-xl px-4 py-3 max-w-[500px]">
                    <p className="text-sm text-[#100f0c]">{query}</p>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-1">
                    <button className="flex items-center gap-1.5 px-2 py-1 rounded text-xs text-[#706d66] hover:bg-black/5">
                      <IconSquareBehindSquare1 size={12} />
                      Copy
                    </button>
                    <button className="flex items-center gap-1.5 px-2 py-1 rounded text-xs text-[#706d66] hover:bg-black/5">
                      <IconPencil size={12} />
                      Edit query
                    </button>
                  </div>
                </div>

                {/* AI Response / Thinking States */}
                <div className="flex flex-col gap-4">
                  {/* Working header */}
                  <button 
                    onClick={() => setThinkingExpanded(!thinkingExpanded)}
                    className="flex items-center gap-1 text-sm text-[#100f0c] hover:opacity-80"
                  >
                    <span className="font-medium">
                      {isThinking ? "Working..." : `Completed in ${thinkingSteps.length} steps`}
                    </span>
                    <motion.div
                      animate={{ rotate: thinkingExpanded ? 0 : -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IconChevronDownSmall size={16} />
                    </motion.div>
                  </button>

                  {/* Thinking steps */}
                  <AnimatePresence>
                    {thinkingExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-4 pl-2 border-l-2 border-[#ecebe9]">
                          {thinkingSteps.map((step, index) => (
                            <motion.div
                              key={step.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex gap-3"
                            >
                              {/* Status indicator */}
                              <div className="flex items-start pt-1.5 -ml-[9px]">
                                {step.status === "completed" ? (
                                  <div className="size-4 rounded-full bg-[#100f0c] flex items-center justify-center">
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                      <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                  </div>
                                ) : step.status === "in-progress" ? (
                                  <div className="size-4 rounded-full border-2 border-[#100f0c] border-t-transparent animate-spin" />
                                ) : (
                                  <div className="size-4 rounded-full border-2 border-[#cccac6]" />
                                )}
                              </div>

                              {/* Step content */}
                              <div className="flex-1 pb-2">
                                <p className={cn(
                                  "text-sm font-medium",
                                  step.status === "pending" ? "text-[#706d66]" : "text-[#100f0c]"
                                )}>
                                  {step.title}
                                </p>
                                
                                {step.description && step.status !== "pending" && (
                                  <p className="text-sm text-[#706d66] mt-1">
                                    {step.description}
                                  </p>
                                )}

                                {/* Details */}
                                {step.details && step.status !== "pending" && (
                                  <div className="mt-2">
                                    {step.details.type === "file" && (
                                      <div className="flex flex-col gap-1">
                                        {(step.details.content as string[]).map((fileName, i) => (
                                          <div key={i} className="flex items-center gap-2 bg-white border border-[#ecebe9] rounded px-3 py-2">
                                            <img 
                                              src={fileName.endsWith('.pdf') ? iconPdf : fileName.endsWith('.xlsx') ? iconSpreadsheet : iconDoc} 
                                              alt="" 
                                              className="w-4 h-4" 
                                            />
                                            <span className="text-sm text-[#100f0c] flex-1">{fileName}</span>
                                            <span className="text-xs text-[#706d66] uppercase">
                                              {fileName.split('.').pop()}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    
                                    {step.details.type === "terms" && (
                                      <div className="flex flex-wrap gap-1.5">
                                        {(step.details.content as string[]).map((term, i) => (
                                          <span 
                                            key={i}
                                            className="inline-flex items-center gap-1 px-2 py-1 bg-white border border-[#ecebe9] rounded text-xs text-[#524f49]"
                                          >
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                              <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.5"/>
                                              <path d="M6 4V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                            </svg>
                                            {term}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom composer */}
            <div className="p-4">
              <div className="max-w-[732px] mx-auto">
                <div
                  className={cn(
                    "w-full bg-bg-subtle rounded-xl overflow-hidden transition-shadow duration-200",
                    isFocused || hasComposerContent
                      ? "shadow-[0px_0px_0px_0.5px_rgba(0,0,0,0.3),0px_2px_8px_0px_rgba(0,0,0,0.1)]"
                      : "shadow-[0px_0px_0px_0.5px_rgba(0,0,0,0.1),0px_2px_8px_0px_rgba(0,0,0,0.04)]"
                  )}
                >
                  {/* Attached files row */}
                  <AnimatePresence>
                    {composerFiles.length > 0 && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pt-3 pb-0">
                          <div className="flex gap-2 flex-wrap">
                            {composerFiles.map((file) => (
                              <motion.div
                                key={file.id}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="group relative flex items-center h-10 bg-white border border-[#ecebe9] rounded-[6px] pr-3 min-w-[140px] max-w-[180px] hover:bg-[#fafaf9] transition-colors"
                              >
                                <button
                                  onClick={() => removeComposerFile(file.id)}
                                  className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 size-[14px] rounded bg-[#cccac6] hover:bg-[#100f0c] flex items-center justify-center transition-all"
                                >
                                  <IconCrossSmall size={10} className="text-white" />
                                </button>
                                <div className="p-2">
                                  <div className="rounded bg-[#f6f5f4] size-6 flex items-center justify-center">
                                    <img src={getFileIcon(file.type)} alt="" className="w-4 h-4" />
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-center">
                                  <p className="text-xs font-medium text-[#100f0c] truncate leading-4">{file.name}</p>
                                  <p className="text-[10px] text-[#706d66] leading-[14px]">{file.type.toUpperCase()} · {file.size}</p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Text input area - compact */}
                  <div className="px-4 pt-3 pb-2">
                    <textarea
                      ref={textareaRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="Ask Harvey anything..."
                      className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none min-h-[24px]"
                      rows={1}
                    />
                  </div>

                  {/* Bottom bar */}
                  <div className="px-2 pb-2 flex items-center justify-between">
                    {/* Left buttons */}
                    <div className="flex items-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-black/5 active:bg-black/10 data-[state=open]:bg-black/10 transition-colors">
                            <IconPaperclip1 size={14} className="text-foreground" />
                            <span className="text-xs font-medium text-foreground">Files</span>
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-[240px]">
                          <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => {
                              addComposerFile({ id: "c2", name: "AmpriusTechnologiesInc_2024.xlsx", type: "xlsx", size: "1.8 MB" });
                              addComposerFile({ id: "c3", name: "Redline_MSA_Client_Comments.pdf", type: "pdf", size: "3.1 MB" });
                            }}>
                              <IconArrowOutOfBox size={16} />
                              <span>Upload files</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <img src={iconImanage} alt="" className="w-4 h-4 shrink-0 object-contain" />
                              <span>Add from iManage</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <IconFolderPaper size={16} />
                              <span>Add from Vault Project</span>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">
                            Recent files
                          </DropdownMenuLabel>
                          <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => addComposerFile({ id: "c1", name: "Residential Lease Agreement.docx", type: "docx", size: "2.4 MB" })}>
                              <img src={iconDoc} alt="" className="w-4 h-4 shrink-0" />
                              <span className="truncate">Residential Lease Agreement.docx</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => addComposerFile({ id: "c2", name: "AmpriusTechnologiesInc_2024.xlsx", type: "xlsx", size: "1.8 MB" })}>
                              <img src={iconSpreadsheet} alt="" className="w-4 h-4 shrink-0 object-contain" />
                              <span className="truncate">AmpriusTechnologiesInc_2024.xlsx</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => addComposerFile({ id: "c3", name: "Redline_MSA_Client_Comments.pdf", type: "pdf", size: "3.1 MB" })}>
                              <img src={iconPdf} alt="" className="w-4 h-4 shrink-0 object-contain" />
                              <span className="truncate">Redline_MSA_Client_Comments.pdf</span>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors">
                        <IconCourt size={14} className="text-foreground" />
                        <span className="text-xs font-medium text-foreground">Sources</span>
                      </button>
                    </div>

                    {/* Right buttons */}
                    <div className="flex items-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="p-1.5 rounded-md hover:bg-black/5 transition-colors">
                            <IconAtom size={14} className="text-muted-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Deep Research</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="p-1.5 rounded-md hover:bg-black/5 transition-colors">
                            <IconSettingsSliderHor size={14} className="text-muted-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>AI Model</TooltipContent>
                      </Tooltip>

                      {hasComposerContent ? (
                        <button className="w-8 h-6 flex items-center justify-center rounded-md bg-foreground hover:bg-foreground/90 transition-colors ml-2">
                          <IconArrowRight size={14} className="text-background" />
                        </button>
                      ) : (
                        <>
                          <div className="w-0.5 h-3 bg-border-strong ml-2 mr-1" />
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button className="p-1.5 rounded-md hover:bg-black/5 transition-colors">
                                <IconMicrophone size={14} className="text-muted-foreground" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>Voice input</TooltipContent>
                          </Tooltip>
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
    </TooltipProvider>
  );
}
