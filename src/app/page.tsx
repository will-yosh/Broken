"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { IconPaperclip1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPaperclip1";
import { IconCourt } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCourt";
import { IconAtom } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAtom";
import { IconSettingsSliderHor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSettingsSliderHor";
import { IconMicrophone } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconMicrophone";
import { IconArrowRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowRight";
import { IconHomeOpen } from "@central-icons-react/round-filled-radius-2-stroke-2/IconHomeOpen";
import { IconSquareBehindSquare1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareBehindSquare1";
import { IconFolder1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconFolder1";
import { IconCircleQuestionmark } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCircleQuestionmark";
import { IconPlusLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPlusLarge";
import { IconSquareCursor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSquareCursor";
import { IconLibrary } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLibrary";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconSidebarSimpleLeftWide } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSidebarSimpleLeftWide";
import { IconSidebarSimpleRightWide } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSidebarSimpleRightWide";
import { IconArrowOutOfBox } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowOutOfBox";
import { IconFolderPaper } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconFolderPaper";
import { IconCrossSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossSmall";
import { AnimatePresence } from "framer-motion";
import { SuggestionBar } from "@/components/suggestion-bar";

// Sample suggestions for the demo
const sampleSuggestions = [
  {
    id: "1",
    title: "Set first paragraph tone to friendly",
  },
  {
    id: "2", 
    title: "Add transition sentence between sections",
  },
];

const SIDEBAR_STORAGE_KEY = "ui-playground-sidebar-open";

// File type for attached files
interface AttachedFile {
  id: string;
  name: string;
  type: "docx" | "xlsx" | "pdf";
  size: string;
}

// Figma icon assets for Files dropdown
const iconImanage = "https://www.figma.com/api/mcp/asset/3d83c1e5-40fe-421b-b289-f7d1ab5bda98";
const iconPdf = "https://www.figma.com/api/mcp/asset/ed4f25f3-a4d9-4588-b922-ab5bc03b69c6";
const iconDoc = "https://www.figma.com/api/mcp/asset/fbfebeab-a971-46f9-be47-d176859728c7";
const iconSpreadsheet = "https://www.figma.com/api/mcp/asset/d2762b7c-bf2a-46b8-b27f-94e2dece37dd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Law-related prompts for quick access
const lawPrompts = [
  { id: "0", title: "Discovery responses", prompt: "Review the attached discovery requests and draft responses and objections for each interrogatory and document request. For each request: (1) assert all applicable objections including relevance, proportionality, privilege, and undue burden; (2) draft a response that preserves our objections while providing responsive information where appropriate; (3) identify any documents that may be withheld on privilege grounds for the privilege log. Flag any requests that require client input or clarification before finalizing." },
  { id: "1", title: "Draft contract clause", prompt: "Draft a comprehensive indemnification clause for a software licensing agreement. The clause should cover intellectual property infringement, data breaches, and third-party claims. Include carve-outs for gross negligence and willful misconduct, and specify reasonable caps on liability based on the contract value." },
  { id: "2", title: "Review for risks", prompt: "Review the attached Master Services Agreement and identify all potential legal risks from the client's perspective. Focus on liability limitations, termination provisions, intellectual property ownership, data protection obligations, and any unusual or non-standard terms that deviate from market practice." },
  { id: "3", title: "Summarize agreement", prompt: "Provide an executive summary of the key commercial and legal terms in this Share Purchase Agreement. Include the purchase price structure, closing conditions, representations and warranties, indemnification provisions, and any material conditions precedent that must be satisfied before completion." },
  { id: "4", title: "Compare to standard", prompt: "Compare this vendor's proposed NDA against our standard mutual NDA template. Create a redline summary highlighting all material deviations, categorize each deviation by risk level (high, medium, low), and provide recommended fallback positions for negotiation on each point." },
  { id: "5", title: "Extract obligations", prompt: "Extract and organize all contractual obligations from this Technology License Agreement into a comprehensive compliance checklist. Group obligations by party, include all deadlines and milestone dates, payment schedules, reporting requirements, and renewal or termination notice periods." },
  { id: "6", title: "Check compliance", prompt: "Analyze this data processing agreement for compliance with GDPR requirements. Check for adequacy of data subject rights provisions, data transfer mechanisms, sub-processor obligations, breach notification procedures, and ensure all mandatory clauses under Article 28 are properly addressed." },
  { id: "7", title: "Draft response letter", prompt: "Draft a formal response letter to opposing counsel regarding their recent discovery requests in the pending litigation matter. The response should object to overly broad requests on relevance and proportionality grounds, propose reasonable limitations, and confirm our commitment to meet-and-confer obligations." },
  { id: "8", title: "Analyze precedent", prompt: "Research and analyze recent case law from the Delaware Court of Chancery regarding the application of the business judgment rule in M&A transactions. Focus on cases from the last three years involving challenges to board decisions on deal protections, and summarize the key factors courts consider." },
];

const defaultPlaceholder = "Ask Harvey anything. Type @ to add sources.";

export default function Home() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [placeholderText, setPlaceholderText] = useState(defaultPlaceholder);
  const [showSuggestionBar, setShowSuggestionBar] = useState(true);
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

  const hasContent = inputValue.trim().length > 0 || attachedFiles.length > 0;

  const addFile = (file: AttachedFile) => {
    // Avoid duplicates
    if (!attachedFiles.find(f => f.id === file.id)) {
      setAttachedFiles(prev => [...prev, file]);
    }
  };

  const removeFile = (fileId: string) => {
    setAttachedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const getFileIcon = (type: "docx" | "xlsx" | "pdf") => {
    switch (type) {
      case "docx": return iconDoc;
      case "xlsx": return iconSpreadsheet;
      case "pdf": return iconPdf;
    }
  };

  const getFileBgColor = (type: "docx" | "xlsx" | "pdf") => {
    switch (type) {
      case "docx": return "bg-blue-500/5";
      case "xlsx": return "bg-green-500/5";
      case "pdf": return "bg-red-500/5";
    }
  };

  const handleSubmit = () => {
    if (hasContent || attachedFiles.length > 0) {
      // Store query data in sessionStorage for the chat page
      const chatData = {
        query: inputValue,
        files: attachedFiles,
      };
      sessionStorage.setItem('chatData', JSON.stringify(chatData));
      
      // Navigate to chat thread with unique ID
      const threadId = Date.now().toString(36);
      router.push(`/chat/${threadId}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea (max 440px)
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 440)}px`;
    }
  }, [inputValue]);

  // Preload dropdown icons to prevent blinking on first open
  useEffect(() => {
    const icons = [iconImanage, iconPdf, iconDoc, iconSpreadsheet];
    icons.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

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
                      "flex items-center rounded-sm",
                      isSidebarOpen
                        ? "h-8 w-full gap-2.5 px-2.5 bg-[var(--neutral-200)]"
                        : "size-9 justify-center bg-[var(--neutral-200)]"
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
          <div className="relative flex flex-1 flex-col items-center justify-center rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9]">
            {/* Suggestion Bar - floating at bottom */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
              <AnimatePresence>
                {showSuggestionBar && (
                  <SuggestionBar
                    suggestions={sampleSuggestions}
                    onAccept={(s) => console.log("Accepted:", s)}
                    onReject={(s) => console.log("Rejected:", s)}
                    onSeeMore={(s) => console.log("See more:", s)}
                    onClose={() => setShowSuggestionBar(false)}
                  />
                )}
              </AnimatePresence>
              {!showSuggestionBar && (
                <button
                  onClick={() => setShowSuggestionBar(true)}
                  className="px-3 py-1.5 bg-foreground text-background text-sm rounded-md hover:opacity-90"
                >
                  Show Suggestion Bar
                </button>
              )}
            </div>
            {/* Chat Composer */}
            <div className="w-full max-w-[694px]">
              {/* Matter and Prompts row */}
              <div className="flex items-center justify-between mb-1 px-1">
                <button className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-bg-subtle-hover transition-colors">
                  <span className="text-xs font-medium text-muted-foreground">Matter</span>
                  <IconChevronDownSmall size={12} className="text-muted-foreground" />
                </button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-bg-subtle-hover data-[state=open]:bg-bg-subtle-hover transition-colors">
                      <span className="text-xs font-medium text-muted-foreground">Prompts</span>
                      <IconChevronDownSmall size={12} className="text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[280px]" onCloseAutoFocus={(e) => e.preventDefault()}>
                    <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">
                      Quick prompts
                    </DropdownMenuLabel>
                    {lawPrompts.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        onMouseEnter={() => setPlaceholderText(item.prompt)}
                        onMouseLeave={() => setPlaceholderText(defaultPlaceholder)}
                        onClick={() => {
                          setInputValue(item.prompt);
                          setPlaceholderText(defaultPlaceholder);
                          textareaRef.current?.focus();
                        }}
                        className="cursor-pointer"
                      >
                        <span className="truncate">{item.title}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            <div
              className={cn(
                "w-full bg-bg-subtle rounded-2xl overflow-hidden transition-shadow duration-200",
                isFocused || hasContent || attachedFiles.length > 0
                  ? "shadow-[0px_0px_0px_0.5px_rgba(0,0,0,0.3),0px_2px_8px_0px_rgba(0,0,0,0.1),0px_4px_24px_0px_rgba(0,0,0,0.04)]"
                  : "shadow-[0px_0px_0px_0.5px_rgba(0,0,0,0.1),0px_2px_8px_0px_rgba(0,0,0,0.04),0px_4px_16px_0px_rgba(0,0,0,0.04)]"
              )}
            >
              {/* Attached files row */}
              {attachedFiles.length > 0 && (
                <div className="px-4 pt-4 pb-0">
                  <div className="flex gap-2 flex-wrap">
                    {attachedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="group relative flex items-center h-10 bg-white border border-[#ecebe9] rounded-[6px] pr-3 min-w-[160px] max-w-[200px] hover:bg-[#fafaf9] transition-colors"
                      >
                        {/* Close button - top right corner on hover */}
                        <button
                          onClick={() => removeFile(file.id)}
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
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Text input area */}
              <div className="px-6 pt-5 pb-4">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholderText}
                  className="w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground resize-none outline-none min-h-[48px] max-h-[440px] overflow-y-auto"
                  rows={1}
                />
              </div>

              {/* Bottom bar */}
              <div className="px-3 pb-3 flex items-center justify-between">
                {/* Left buttons */}
                <div className="flex items-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-black/5 active:bg-black/10 data-[state=open]:bg-black/10 transition-colors">
                        <IconPaperclip1 size={16} className="text-foreground" />
                        <span className="text-sm font-medium text-foreground">Files</span>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[240px] animate-none">
                      <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => {
                            addFile({ id: "2", name: "AmpriusTechnologiesInc_2024.xlsx", type: "xlsx", size: "1.8 MB" });
                            addFile({ id: "3", name: "Redline_MSA_Client_Comments.pdf", type: "pdf", size: "3.1 MB" });
                            addFile({ id: "4", name: "2020-01-02_SOW_3_Product.xlsx", type: "xlsx", size: "856 KB" });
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
                        <DropdownMenuItem onClick={() => addFile({ id: "1", name: "Residential Lease Agreement.docx", type: "docx", size: "2.4 MB" })}>
                          <img src={iconDoc} alt="" className="w-4 h-4 shrink-0" />
                          <span className="truncate">Residential Lease Agreement.docx</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addFile({ id: "2", name: "AmpriusTechnologiesInc_2024.xlsx", type: "xlsx", size: "1.8 MB" })}>
                          <img src={iconSpreadsheet} alt="" className="w-4 h-4 shrink-0 object-contain" />
                          <span className="truncate">AmpriusTechnologiesInc_2024.xlsx</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addFile({ id: "3", name: "Redline_MSA_Client_Comments.pdf", type: "pdf", size: "3.1 MB" })}>
                          <img src={iconPdf} alt="" className="w-4 h-4 shrink-0 object-contain" />
                          <span className="truncate">Redline_MSA_Client_Comments.pdf</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addFile({ id: "4", name: "2020-01-02_SOW_3_Product.xlsx", type: "xlsx", size: "856 KB" })}>
                          <img src={iconSpreadsheet} alt="" className="w-4 h-4 shrink-0 object-contain" />
                          <span className="truncate">2020-01-02_SOW_3_Product.xlsx</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addFile({ id: "5", name: "Exhibit_A_Pricing_Schedule.pdf", type: "pdf", size: "1.2 MB" })}>
                          <img src={iconPdf} alt="" className="w-4 h-4 shrink-0 object-contain" />
                          <span className="truncate">Exhibit_A_Pricing_Schedule.pdf</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addFile({ id: "6", name: "2019-03-14_Master_Services.docx", type: "docx", size: "945 KB" })}>
                          <img src={iconDoc} alt="" className="w-4 h-4 shrink-0" />
                          <span className="truncate">2019-03-14_Master_Services.docx</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors">
                    <IconCourt size={16} className="text-foreground" />
                    <span className="text-sm font-medium text-foreground">Sources</span>
                  </button>
                </div>

                {/* Right buttons */}
                <div className="flex items-center">
                  <div className="flex items-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="p-2 rounded-md hover:bg-bg-subtle-hover transition-colors">
                          <IconAtom size={16} className="text-muted-foreground" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Deep Research</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="p-2 rounded-md hover:bg-bg-subtle-hover transition-colors">
                          <IconSettingsSliderHor size={16} className="text-muted-foreground" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>AI Model</TooltipContent>
                    </Tooltip>
                  </div>

                  {hasContent ? (
                    <button
                      onClick={handleSubmit}
                      className="w-10 h-8 flex items-center justify-center rounded-md bg-foreground hover:bg-foreground/90 transition-colors ml-3"
                    >
                      <IconArrowRight size={16} className="text-background" />
                    </button>
                  ) : (
                    <>
                      <div className="w-0.5 h-3 bg-border-strong ml-2.5 mr-2" />
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="p-2 rounded-md hover:bg-bg-subtle-hover transition-colors">
                            <IconMicrophone size={16} className="text-muted-foreground" />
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
    </TooltipProvider>
  );
}
