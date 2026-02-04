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
import { IconSquareCursor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareCursor";
import { IconLibrary } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLibrary";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconArrowLeft } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowLeft";
import { IconPencil } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPencil";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconSidebarSimpleLeftWide } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSidebarSimpleLeftWide";
import { IconSidebarSimpleRightWide } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSidebarSimpleRightWide";
import { IconSquareBehindSquare1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareBehindSquare1";

const SIDEBAR_STORAGE_KEY = "ui-playground-sidebar-open";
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored !== null) setIsSidebarOpen(stored === "true");
  }, []);
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      return next;
    });
  };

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

  // Load chat data from sessionStorage
  useEffect(() => {
    const chatDataStr = sessionStorage.getItem("chatData");
    if (chatDataStr) {
      try {
        const chatData = JSON.parse(chatDataStr);
        setQuery(chatData.query || "");
        setAttachedFiles(chatData.files || []);
      } catch {
        // If no data, use placeholder
        setQuery("Can you help me analyze this?");
      }
    } else {
      setQuery("Can you help me analyze this?");
    }
  }, []);

  // Focus thread name input when editing
  useEffect(() => {
    if (isEditingThreadName && threadNameInputRef.current) {
      threadNameInputRef.current.focus();
      threadNameInputRef.current.select();
    }
  }, [isEditingThreadName]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [query]);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen overflow-hidden bg-accent">
        {/* Sidebar - expandable/collapsible */}
        <aside
          className={cn(
            "ml-1 flex shrink-0 flex-col justify-between py-2.5 transition-[width] duration-200 ease-out",
            isSidebarOpen ? "w-[220px] items-stretch px-2" : "w-[52px] items-center"
          )}
        >
          <div className={cn("flex flex-col gap-4", isSidebarOpen ? "w-full" : "items-center")}>
            {/* Top: logo + toggle (expanded) or toggle only (collapsed) */}
            <div className="flex h-[56px] items-center justify-between gap-2">
              {isSidebarOpen ? (
                <>
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <img
                      src="/wl-logo.png"
                      alt="WL"
                      className="size-5 shrink-0 rounded object-cover"
                      width={20}
                      height={20}
                    />
                    <span className="truncate text-sm font-medium">Harvey</span>
                  </div>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={toggleSidebar}
                        className="flex size-9 shrink-0 items-center justify-center rounded-md hover:bg-black/10"
                        aria-label="Collapse sidebar"
                      >
                        <IconSidebarSimpleLeftWide size={16} className="text-foreground" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="flex h-8 items-center py-0">
                      Collapse sidebar
                    </TooltipContent>
                  </Tooltip>
                </>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={toggleSidebar}
                      className="flex size-9 items-center justify-center rounded-md hover:bg-black/10"
                      aria-label="Expand sidebar"
                    >
                      <IconSidebarSimpleRightWide size={16} className="text-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="flex h-8 items-center py-0">
                    Expand sidebar
                  </TooltipContent>
                </Tooltip>
              )}
            </div>

            {/* Create button */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => router.push("/")}
                  className={cn(
                    "flex rounded-sm border border-border bg-background hover:bg-black/5",
                    isSidebarOpen ? "h-9 w-full items-center justify-center gap-2 px-3" : "size-9 items-center justify-center"
                  )}
                >
                  <IconPlusLarge size={16} />
                  {isSidebarOpen && <span className="text-sm font-medium">Create</span>}
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">New thread</TooltipContent>
            </Tooltip>

            {/* Navigation */}
            <nav className={cn("flex flex-col", isSidebarOpen ? "w-full gap-0.5" : "items-center")}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => router.push("/")}
                    className={cn(
                      "flex items-center rounded-sm bg-[var(--neutral-200)]",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconHomeOpen size={16} />
                    {isSidebarOpen && <span className="text-sm">Assistant</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Home</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center rounded-sm hover:bg-black/10",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconSquareBehindSquare1 size={16} className="text-foreground shrink-0" />
                    {isSidebarOpen && <span className="text-sm">Spaces</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Spaces</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center rounded-sm hover:bg-black/10",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconFolder1 size={16} className="text-foreground shrink-0" />
                    {isSidebarOpen && <span className="text-sm">Vault</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Vault</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center rounded-sm hover:bg-black/10",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconSquareCursor size={16} className="text-foreground shrink-0" />
                    {isSidebarOpen && <span className="text-sm">Workflows</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Workflows</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center rounded-sm hover:bg-black/10",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconClock size={16} className="text-foreground shrink-0" />
                    {isSidebarOpen && <span className="text-sm">History</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">History</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center rounded-sm hover:bg-black/10",
                      isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                    )}
                  >
                    <IconLibrary size={16} className="text-foreground shrink-0" />
                    {isSidebarOpen && <span className="text-sm">Library</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Library</TooltipContent>
              </Tooltip>
            </nav>
          </div>

          {/* Bottom nav */}
          <div className={cn("flex flex-col gap-1", !isSidebarOpen && "items-center")}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    "flex items-center rounded-sm hover:bg-black/10",
                    isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                  )}
                >
                  <IconSettingsSliderHor size={16} className="text-foreground shrink-0" />
                  {isSidebarOpen && <span className="text-sm">Settings</span>}
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Settings</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    "flex items-center rounded-sm hover:bg-black/10",
                    isSidebarOpen ? "h-8 w-full gap-2.5 px-2.5" : "size-9 justify-center"
                  )}
                >
                  <IconCircleQuestionmark size={16} className="text-foreground shrink-0" />
                  {isSidebarOpen && <span className="text-sm">Help</span>}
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

                {/* AI Response Placeholder */}
                <div className="text-sm text-muted-foreground">
                  Placeholder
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
