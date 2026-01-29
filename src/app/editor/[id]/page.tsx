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

export default function EditorPage() {
  const router = useRouter();
  const [documentName, setDocumentName] = useState("Residential Lease Agreement");
  const [isEditingDocumentName, setIsEditingDocumentName] = useState(false);
  const documentNameInputRef = useRef<HTMLInputElement>(null);
  
  // Chat panel state
  const [chatPanelOpen, setChatPanelOpen] = useState(true);
  const [chatInputValue, setChatInputValue] = useState("");
  const [chatFocused, setChatFocused] = useState(false);
  const [composerFiles, setComposerFiles] = useState<AttachedFile[]>([]);
  const chatTextareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Thread state - for displaying submitted query
  const [query, setQuery] = useState("");
  const [queryFiles, setQueryFiles] = useState<AttachedFile[]>([]);
  const [threadName, setThreadName] = useState("New conversation");
  const [isEditingThreadName, setIsEditingThreadName] = useState(false);
  const threadNameInputRef = useRef<HTMLInputElement>(null);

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

  const hasChatContent = chatInputValue.trim().length > 0 || composerFiles.length > 0;

  // Load chat data from sessionStorage
  useEffect(() => {
    const chatDataStr = sessionStorage.getItem("chatData");
    if (chatDataStr) {
      try {
        const chatData = JSON.parse(chatDataStr);
        setQuery(chatData.query || "");
        setQueryFiles(chatData.files || []);
      } catch {
        // If no data, leave empty
      }
    }
  }, []);

  // Focus document name input when editing
  useEffect(() => {
    if (isEditingDocumentName && documentNameInputRef.current) {
      documentNameInputRef.current.focus();
      documentNameInputRef.current.select();
    }
  }, [isEditingDocumentName]);

  // Focus thread name input when editing
  useEffect(() => {
    if (isEditingThreadName && threadNameInputRef.current) {
      threadNameInputRef.current.focus();
      threadNameInputRef.current.select();
    }
  }, [isEditingThreadName]);

  // Auto-resize chat textarea
  useEffect(() => {
    if (chatTextareaRef.current) {
      chatTextareaRef.current.style.height = "auto";
      chatTextareaRef.current.style.height = `${Math.min(chatTextareaRef.current.scrollHeight, 200)}px`;
    }
  }, [chatInputValue]);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen overflow-hidden bg-accent">
        {/* Sidebar */}
        <aside className="flex w-[68px] shrink-0 flex-col items-center justify-between py-2.5">
          <div className="flex flex-col items-center gap-4">
            {/* Logo */}
            <div className="flex h-[56px] items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2.625 6.5C2.625 4.36066 4.36066 2.625 6.5 2.625H17.5C19.6393 2.625 21.375 4.36066 21.375 6.5V17.5C21.375 19.6393 19.6393 21.375 17.5 21.375H6.5C4.36066 21.375 2.625 19.6393 2.625 17.5V6.5ZM9.83333 7.125C9.83333 6.7798 10.1131 6.5 10.4583 6.5H11.0833C11.4285 6.5 11.7083 6.7798 11.7083 7.125V11.0625H15.6458C15.991 11.0625 16.2708 11.3423 16.2708 11.6875V12.3125C16.2708 12.6577 15.991 12.9375 15.6458 12.9375H11.7083V16.875C11.7083 17.2202 11.4285 17.5 11.0833 17.5H10.4583C10.1131 17.5 9.83333 17.2202 9.83333 16.875V12.9375H7.14583C6.80063 12.9375 6.52083 12.6577 6.52083 12.3125V11.6875C6.52083 11.3423 6.80063 11.0625 7.14583 11.0625H9.83333V7.125Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* Main nav */}
            <nav className="flex flex-col items-center gap-1">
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
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconPlusLarge size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">New</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconInboxEmpty size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Inbox</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconToolbox size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Workflows</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconSquareCursor size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Templates</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconClock size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">History</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconFolder1 size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Files</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                    <IconLibrary size={16} className="text-muted-foreground" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Library</TooltipContent>
              </Tooltip>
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

        {/* Main content area */}
        <div className="flex min-h-0 flex-1 gap-2.5 py-2.5 pr-2.5 pl-1 overflow-hidden">
          {/* Chat Thread Panel */}
          <AnimatePresence>
            {chatPanelOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 380, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="shrink-0 overflow-hidden"
              >
                <div className="flex h-full w-[380px] flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
                  {/* Chat Header */}
                  <header className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <div className="flex items-center gap-1 min-w-0">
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
                          className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-black/5 transition-colors min-w-0"
                        >
                          <span className="text-sm font-medium truncate">{threadName}</span>
                          <IconPencil size={12} className="text-muted-foreground shrink-0" />
                        </button>
                      )}
                    </div>
                    <button 
                      onClick={() => setChatPanelOpen(false)}
                      className="p-1.5 rounded-md hover:bg-black/5 shrink-0"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M9 3v18" />
                      </svg>
                    </button>
                  </header>

                  {/* Chat Messages */}
                  <div className="flex-1 overflow-y-auto p-4">
                    {query ? (
                      <div className="flex flex-col gap-4">
                        {/* User Message */}
                        <div className="flex flex-col items-end gap-1">
                          {/* Attached files chips */}
                          {queryFiles.length > 0 && (
                            <div className="flex flex-wrap gap-1 justify-end">
                              {queryFiles.map((file) => (
                                <div
                                  key={file.id}
                                  className="flex items-center gap-1.5 bg-white border border-[#ecebe9] rounded-md px-2 py-1"
                                >
                                  <img src={getFileIcon(file.type)} alt="" className="w-3 h-3" />
                                  <span className="text-[10px] font-medium text-[#524f49] truncate max-w-[120px]">
                                    {file.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Message bubble */}
                          <div className="bg-[#f6f5f4] rounded-xl px-3 py-2 max-w-full">
                            <p className="text-sm text-[#100f0c]">{query}</p>
                          </div>
                        </div>

                        {/* AI Response Placeholder */}
                        <div className="text-sm text-muted-foreground">
                          Placeholder
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground text-center py-8">
                        Ask a question about this document
                      </div>
                    )}
                  </div>

                  {/* Chat Composer */}
                  <div className="p-3">
                    <div
                      className={cn(
                        "w-full bg-bg-subtle rounded-xl overflow-hidden transition-shadow duration-200",
                        chatFocused || hasChatContent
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
                                    className="group relative flex items-center h-10 bg-white border border-[#ecebe9] rounded-[6px] pr-3 min-w-[120px] max-w-[160px] hover:bg-[#fafaf9] transition-colors"
                                  >
                                    <div className="flex items-center justify-center w-10 h-10 shrink-0">
                                      <img src={getFileIcon(file.type)} alt="" className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col min-w-0 flex-1">
                                      <span className="text-xs font-medium text-[#100f0c] truncate">{file.name}</span>
                                      <span className="text-[10px] text-[#706d66]">{file.size}</span>
                                    </div>
                                    <button
                                      onClick={() => removeComposerFile(file.id)}
                                      className="absolute -top-1.5 -right-1.5 size-4 bg-[#524f49] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                      <IconCrossSmall size={10} className="text-white" />
                                    </button>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Input area */}
                      <div className="p-3">
                        <textarea
                          ref={chatTextareaRef}
                          value={chatInputValue}
                          onChange={(e) => setChatInputValue(e.target.value)}
                          onFocus={() => setChatFocused(true)}
                          onBlur={() => setChatFocused(false)}
                          placeholder="Ask about this document..."
                          rows={1}
                          className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground max-h-[200px] overflow-y-auto"
                        />
                      </div>

                      {/* Bottom toolbar */}
                      <div className="flex items-center justify-between px-3 pb-3">
                        <div className="flex items-center gap-1">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-black/5 active:bg-black/10 data-[state=open]:bg-black/10 transition-colors">
                                <IconPaperclip1 size={14} className="text-muted-foreground" />
                                <span className="text-xs font-medium text-muted-foreground">Files</span>
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[240px]">
                              <DropdownMenuGroup>
                                <DropdownMenuItem>
                                  <IconArrowOutOfBox size={14} className="text-muted-foreground" />
                                  <span>Upload files</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <img src={iconImanage} alt="" className="w-4 h-4" />
                                  <span>iManage</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <IconFolderPaper size={14} className="text-muted-foreground" />
                                  <span>Matter files</span>
                                </DropdownMenuItem>
                              </DropdownMenuGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="flex items-center gap-1">
                          <AnimatePresence>
                            {hasChatContent && (
                              <motion.button
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="flex size-7 items-center justify-center rounded-full bg-foreground text-background hover:bg-foreground/90 transition-colors"
                              >
                                <IconArrowRight size={14} />
                              </motion.button>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Document Editor */}
          <div className="relative flex min-h-0 min-w-0 flex-1 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
            {/* Early Access Banner */}
            <div className="flex items-center justify-center bg-[#dee3e3] py-1.5 text-xs font-medium text-[#1e6a71]">
              This feature is in Early Access. Some functionality may be incomplete or change.
            </div>
            {/* Editor Header */}
            <header className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                {!chatPanelOpen && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button 
                        onClick={() => setChatPanelOpen(true)}
                        className="p-1.5 rounded-md hover:bg-black/5"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <path d="M9 3v18" />
                        </svg>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Open chat panel</TooltipContent>
                  </Tooltip>
                )}
                <img src={iconDoc} alt="" className="w-5 h-5" />
                {isEditingDocumentName ? (
                  <input
                    ref={documentNameInputRef}
                    type="text"
                    value={documentName}
                    onChange={(e) => setDocumentName(e.target.value)}
                    onBlur={() => {
                      setIsEditingDocumentName(false);
                      if (!documentName.trim()) setDocumentName("Untitled");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setIsEditingDocumentName(false);
                        if (!documentName.trim()) setDocumentName("Untitled");
                      }
                      if (e.key === "Escape") {
                        setIsEditingDocumentName(false);
                      }
                    }}
                    size={Math.max(documentName.length, 10)}
                    className="text-sm font-medium bg-transparent outline-none ring-1 ring-foreground/50 rounded px-1.5 py-0.5"
                  />
                ) : (
                  <button
                    onClick={() => setIsEditingDocumentName(true)}
                    className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-black/5 transition-colors"
                  >
                    <span className="text-sm font-medium">{documentName}</span>
                    <IconPencil size={12} className="text-muted-foreground" />
                  </button>
                )}
              </div>
            </header>

            {/* Document Canvas */}
            <div className="flex-1 overflow-auto bg-[#e8e6e3]">
              <div className="flex justify-center py-8">
                <div
                  className="mx-auto bg-white shadow-[0px_0px_0px_1px_rgba(200,200,200,1)] p-[96px] origin-top transition-transform duration-200 max-w-full"
                  style={{ width: "816px", minHeight: "1056px" }}
                >
                  {/* Document content placeholder */}
                  <h1 className="text-2xl font-bold mb-6">RESIDENTIAL LEASE AGREEMENT</h1>
                  
                  <p className="text-sm text-[#333] mb-4">
                    This Residential Lease Agreement (&quot;Agreement&quot;) is entered into as of [DATE], by and between:
                  </p>
                  
                  <p className="text-sm text-[#333] mb-4">
                    <strong>LANDLORD:</strong> [Landlord Name], with an address of [Landlord Address] (&quot;Landlord&quot;)
                  </p>
                  
                  <p className="text-sm text-[#333] mb-4">
                    <strong>TENANT:</strong> [Tenant Name], with an address of [Tenant Address] (&quot;Tenant&quot;)
                  </p>
                  
                  <h2 className="text-lg font-semibold mt-8 mb-4">1. PROPERTY</h2>
                  <p className="text-sm text-[#333] mb-4">
                    The Landlord agrees to rent to the Tenant the property located at [Property Address] (&quot;Premises&quot;), including [description of property, furnishings, appliances, etc.].
                  </p>
                  
                  <h2 className="text-lg font-semibold mt-8 mb-4">2. TERM</h2>
                  <p className="text-sm text-[#333] mb-4">
                    The lease term shall begin on [Start Date] and end on [End Date], unless terminated earlier in accordance with this Agreement.
                  </p>
                  
                  <h2 className="text-lg font-semibold mt-8 mb-4">3. RENT</h2>
                  <p className="text-sm text-[#333] mb-4">
                    The Tenant agrees to pay [Monthly Rent Amount] per month as rent for the Premises. Rent is due on the [Day] of each month and shall be paid via [Payment Method].
                  </p>
                  
                  <h2 className="text-lg font-semibold mt-8 mb-4">4. SECURITY DEPOSIT</h2>
                  <p className="text-sm text-[#333] mb-4">
                    Upon execution of this Agreement, the Tenant shall pay a security deposit of [Security Deposit Amount]. This deposit shall be held by the Landlord as security for the Tenant&apos;s performance of obligations under this Agreement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
