"use client";

import { useState, useRef, useEffect, useCallback } from "react";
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
import { IconArrowLeft } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconArrowLeft";
import { IconDotGrid1x3Horizontal } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconDotGrid1x3Horizontal";
import { IconPeopleAdd2 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPeopleAdd2";
import { IconArrowInbox } from "@central-icons-react/round-filled-radius-2-stroke-2/IconArrowInbox";
import { IconBold } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconBold";
import { IconItalic } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconItalic";
import { IconUnderline } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconUnderline";
import { IconStrikeThrough } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStrikeThrough";
import { IconBarsThree2 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconBarsThree2";
import { IconAlignmentCenter } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAlignmentCenter";
import { IconAlignmentRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAlignmentRight";
import { IconChainLink3 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChainLink3";
import { IconCheckmark1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCheckmark1";
import { IconListBullets } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconListBullets";
import { IconNumberedList } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconNumberedList";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconCrossLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossLarge";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconPencil } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPencil";
import { IconStepBack } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStepBack";
import { IconStepForwards } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStepForwards";
import { IconColorPalette } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconColorPalette";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Editor() {
  const [activeTab, setActiveTab] = useState<"home" | "insert" | "layout" | "references" | "review" | "view">("home");
  const [documentMode, setDocumentMode] = useState<"editing" | "reviewing" | "viewing">("editing");
  const [fontSize, setFontSize] = useState("11");
  const [isEditingFontSize, setIsEditingFontSize] = useState(false);
  const [zoomLevel, setZoomLevel] = useState("100");
  const [separatePages, setSeparatePages] = useState(true);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [textStyle, setTextStyle] = useState("Normal");
  const [selectedFont, setSelectedFont] = useState("Times New Roman");
  const [fileName, setFileName] = useState("Residential Lease Agreement.docx");
  const [isEditingFileName, setIsEditingFileName] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [zoomSliderOpacity, setZoomSliderOpacity] = useState(0);
  const fontSizeInputRef = useRef<HTMLInputElement>(null);
  const fileNameInputRef = useRef<HTMLInputElement>(null);
  const documentAreaRef = useRef<HTMLDivElement>(null);
  const zoomSliderRef = useRef<HTMLDivElement>(null);

  const colorOptions = [
    { name: "Black", value: "#000000" },
    { name: "Charcoal", value: "#36454F" },
    { name: "Crimson", value: "#B91C1C" },
    { name: "Forest Green", value: "#166534" },
    { name: "Navy Blue", value: "#1E3A8A" },
    { name: "Royal Purple", value: "#6B21A8" },
    { name: "Deep Teal", value: "#0F766E" },
    { name: "Burnt Orange", value: "#C2410C" },
    { name: "Indigo", value: "#4338CA" },
    { name: "Slate", value: "#475569" },
  ];

  const fontOptions = [
    { name: "Times New Roman", family: "'Times New Roman', Times, serif" },
    { name: "Arial", family: "Arial, Helvetica, sans-serif" },
    { name: "Georgia", family: "Georgia, serif" },
    { name: "Garamond", family: "Garamond, serif" },
    { name: "Palatino", family: "'Palatino Linotype', 'Book Antiqua', Palatino, serif" },
    { name: "Courier New", family: "'Courier New', Courier, monospace" },
    { name: "Verdana", family: "Verdana, Geneva, sans-serif" },
    { name: "Trebuchet MS", family: "'Trebuchet MS', sans-serif" },
  ];

  const getSelectedFontFamily = () => {
    return fontOptions.find(f => f.name === selectedFont)?.family || "'Times New Roman', Times, serif";
  };

  useEffect(() => {
    if (isEditingFontSize && fontSizeInputRef.current) {
      fontSizeInputRef.current.focus();
      fontSizeInputRef.current.select();
    }
  }, [isEditingFontSize]);

  useEffect(() => {
    if (isEditingFileName && fileNameInputRef.current) {
      fileNameInputRef.current.focus();
      fileNameInputRef.current.select();
    }
  }, [isEditingFileName]);

  // Track mouse position for zoom slider proximity effect
  const handleDocumentAreaMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!documentAreaRef.current || !zoomSliderRef.current) return;
    
    const areaRect = documentAreaRef.current.getBoundingClientRect();
    const sliderRect = zoomSliderRef.current.getBoundingClientRect();
    
    // Calculate distance from mouse to slider center
    const sliderCenterX = sliderRect.left + sliderRect.width / 2;
    const sliderCenterY = sliderRect.top + sliderRect.height / 2;
    
    const distanceX = e.clientX - sliderCenterX;
    const distanceY = e.clientY - sliderCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    // Start fading in when within 200px, fully visible at 50px
    const maxDistance = 200;
    const minDistance = 50;
    const opacity = Math.max(0, Math.min(1, (maxDistance - distance) / (maxDistance - minDistance)));
    
    setZoomSliderOpacity(opacity);
  }, []);

  const handleDocumentAreaMouseLeave = useCallback(() => {
    setZoomSliderOpacity(0);
  }, []);

  const handleZoomChange = (newZoom: number) => {
    setZoomLevel(String(Math.round(newZoom)));
  };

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
            <button className="flex size-9 items-center justify-center rounded-md bg-[var(--neutral-200)]">
              <IconHomeOpen size={16} />
            </button>
            <button className="relative flex size-9 items-center justify-center rounded-md hover:bg-black/10">
              <IconInboxEmpty size={16} className="text-muted-foreground" />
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
      <div className="flex min-h-0 flex-1 gap-2.5 py-2.5 pr-2.5 pl-1 overflow-x-auto">
        {/* Chat pane */}
        <div className="flex w-[380px] shrink-0 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          {/* Chat header */}
          <header className="flex items-center justify-between px-2.5 py-3 min-h-[56px]">
            <div className="flex items-center">
              <button className="flex size-8 items-center justify-center rounded-md hover:bg-muted">
                <IconArrowLeft size={16} />
              </button>
              <span className="px-1.5 text-sm font-medium">New thread</span>
            </div>
            <button className="flex size-8 items-center justify-center rounded hover:bg-muted">
              <IconDotGrid1x3Horizontal size={16} />
            </button>
          </header>

          {/* Chat content */}
          <div className="flex-1 overflow-auto px-4 py-3">
            {/* Chat messages would go here */}
          </div>
        </div>

        {/* Editor pane */}
        <div className="flex min-h-0 min-w-[600px] flex-1 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          {/* Editor header */}
          <header className="flex items-center justify-between px-4 pt-3 pb-2">
            <div className="flex items-center gap-1.5">
              {/* Word document icon */}
              <div className="flex size-[20px] shrink-0 items-center justify-center rounded-[4px] bg-[rgba(21,93,252,0.06)]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 3H10" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M2 6H10" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M2 9H7" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              {isEditingFileName ? (
                <input
                  ref={fileNameInputRef}
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  onBlur={() => {
                    setIsEditingFileName(false);
                    if (!fileName.trim()) setFileName("Untitled.docx");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setIsEditingFileName(false);
                      if (!fileName.trim()) setFileName("Untitled.docx");
                    }
                    if (e.key === "Escape") {
                      setIsEditingFileName(false);
                    }
                  }}
                  size={Math.max(fileName.length, 20)}
                  className="text-sm font-medium bg-transparent outline-none ring-1 ring-foreground/50 rounded px-1.5 py-0.5"
                />
              ) : (
                <button
                  onClick={() => setIsEditingFileName(true)}
                  className="flex items-center gap-1.5 rounded-md px-1.5 py-1 -ml-1.5 hover:bg-black/5 transition-colors"
                >
                  <span className="text-sm font-medium">{fileName}</span>
                  <IconPencil size={12} className="text-muted-foreground" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <IconPeopleAdd2 size={16} />
                Share
              </Button>
              <Button>
                <IconArrowInbox size={16} />
                Export
              </Button>
              <Button variant="ghost" size="icon">
                <IconCrossLarge size={16} />
              </Button>
            </div>
          </header>

          {/* Toolbar */}
          <div className="flex flex-col px-4">
            {/* Tabs */}
            <div className="flex items-center justify-between px-2 ml-2 mb-2">
              <div className="flex gap-4">
                <button 
                  onClick={() => setActiveTab("home")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "home" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => setActiveTab("insert")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "insert" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Insert
                </button>
                <button 
                  onClick={() => setActiveTab("layout")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "layout" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Layout
                </button>
                <button 
                  onClick={() => setActiveTab("references")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "references" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  References
                </button>
                <button 
                  onClick={() => setActiveTab("review")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "review" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Review
                </button>
                <button 
                  onClick={() => setActiveTab("view")}
                  className={`py-1.5 text-sm font-medium border-b ${activeTab === "view" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  View
                </button>
              </div>

              {/* Mode dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="tertiary" size="sm" className="gap-1.5">
                    <IconPencil size={12} />
                    {documentMode === "editing" && "Editing"}
                    {documentMode === "reviewing" && "Reviewing"}
                    {documentMode === "viewing" && "Viewing"}
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup value={documentMode} onValueChange={(value) => setDocumentMode(value as "editing" | "reviewing" | "viewing")}>
                    <DropdownMenuRadioItem value="editing">Editing</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="reviewing">Reviewing</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="viewing">Viewing</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Formatting toolbar */}
            <div className="flex h-[52px] min-h-[52px] items-center rounded-lg bg-[var(--bg-component)] px-2 overflow-x-auto">
              {activeTab === "home" && (
                <>
                  {/* Undo/Redo */}
                  <Button variant="tertiary" size="icon">
                    <IconStepBack size={16} />
                  </Button>
                  <Button variant="tertiary" size="icon" disabled>
                    <IconStepForwards size={16} />
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Font dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="w-[160px] justify-between gap-0.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                        <span className="flex-1 truncate text-left">{selectedFont}</span>
                        <IconChevronDownSmall size={12} className="text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[200px]">
                      {fontOptions.map((font) => (
                        <DropdownMenuItem 
                          key={font.name} 
                          onClick={() => setSelectedFont(font.name)}
                          className="flex items-center justify-between"
                        >
                          <span style={{ fontFamily: font.family }}>{font.name}</span>
                          {selectedFont === font.name && (
                            <IconCheckmark1 size={14} className="text-muted-foreground" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Font size input */}
                  <div className="flex h-8 w-[54px] items-center rounded-lg hover:bg-black/5 active:bg-black/10 transition-all">
                    {isEditingFontSize ? (
                      <input
                        ref={fontSizeInputRef}
                        type="text"
                        value={fontSize}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          setFontSize(value);
                        }}
                        onBlur={() => {
                          setIsEditingFontSize(false);
                          if (!fontSize || parseInt(fontSize) < 1) setFontSize("11");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            setIsEditingFontSize(false);
                            if (!fontSize || parseInt(fontSize) < 1) setFontSize("11");
                          }
                          if (e.key === "Escape") {
                            setIsEditingFontSize(false);
                          }
                        }}
                        className="h-8 w-[34px] bg-transparent pl-2 text-sm font-medium outline-none cursor-text ring-1 ring-foreground/50 rounded-md"
                      />
                    ) : (
                      <button 
                        className="h-8 w-[34px] pl-2 text-sm font-medium cursor-text text-left"
                        onClick={() => setIsEditingFontSize(true)}
                      >
                        {fontSize}
                      </button>
                    )}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="h-8 w-[20px] flex items-center justify-center cursor-pointer hover:bg-black/5 rounded">
                          <IconChevronDownSmall size={12} className="text-muted-foreground" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" alignOffset={-34} className="min-w-[60px]">
                        {[8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 26, 28, 36, 48, 72].map((size) => (
                          <DropdownMenuItem 
                            key={size} 
                            onClick={() => setFontSize(String(size))}
                            className="flex items-center justify-between"
                          >
                            <span>{size}</span>
                            {fontSize === String(size) && (
                              <IconCheckmark1 size={14} className="text-muted-foreground" />
                            )}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Text formatting */}
                  <Button 
                    variant="tertiary" 
                    size="icon"
                    className={isBold ? "bg-black/10" : ""}
                    onClick={() => setIsBold(!isBold)}
                  >
                    <IconBold size={16} />
                  </Button>
                  <Button 
                    variant="tertiary" 
                    size="icon"
                    className={isItalic ? "bg-black/10" : ""}
                    onClick={() => setIsItalic(!isItalic)}
                  >
                    <IconItalic size={16} />
                  </Button>
                  <Button 
                    variant="tertiary" 
                    size="icon"
                    className={isUnderline ? "bg-black/10" : ""}
                    onClick={() => setIsUnderline(!isUnderline)}
                  >
                    <IconUnderline size={16} />
                  </Button>
                  <Button 
                    variant="tertiary" 
                    size="icon"
                    className={isStrikethrough ? "bg-black/10" : ""}
                    onClick={() => setIsStrikethrough(!isStrikethrough)}
                  >
                    <IconStrikeThrough size={16} />
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Color picker */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="w-12 justify-between pl-2 pr-1.5 data-[state=open]:bg-black/10">
                        <div className="size-3.5 rounded-full" style={{ backgroundColor: selectedColor }} />
                        <IconChevronDownSmall size={12} className="text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[180px]">
                      {colorOptions.map((color) => (
                        <DropdownMenuItem
                          key={color.value}
                          onClick={() => setSelectedColor(color.value)}
                          className="flex items-center gap-2.5"
                        >
                          <div
                            className="size-4 rounded-full shrink-0 ring-1 ring-black/10"
                            style={{ backgroundColor: color.value }}
                          />
                          <span style={{ color: color.value }}>{color.name}</span>
                          {selectedColor === color.value && (
                            <IconCheckmark1 size={14} className="ml-auto text-muted-foreground" />
                          )}
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="flex items-center gap-2">
                        <IconColorPalette size={16} className="text-muted-foreground" />
                        <span>More colors</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Lists */}
                  <Button variant="tertiary" className="w-12 justify-between pl-2 pr-1.5">
                    <IconListBullets size={16} />
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </Button>
                  <Button variant="tertiary" className="w-12 justify-between pl-2 pr-1.5">
                    <IconNumberedList size={16} />
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Alignment */}
                  <Button variant="tertiary" size="icon">
                    <IconBarsThree2 size={16} />
                  </Button>
                  <Button variant="tertiary" size="icon">
                    <IconAlignmentCenter size={16} />
                  </Button>
                  <Button variant="tertiary" size="icon">
                    <IconAlignmentRight size={16} />
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Link */}
                  <Button variant="tertiary" size="icon">
                    <IconChainLink3 size={16} />
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Style dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="w-[100px] justify-between gap-0.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                        <span className="flex-1 truncate text-left">{textStyle}</span>
                        <IconChevronDownSmall size={12} className="text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[180px]">
                      <DropdownMenuItem onClick={() => setTextStyle("Normal")}>
                        Normal
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Heading 1")}>
                        <span className="text-lg font-bold">Heading 1</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Heading 2")}>
                        <span className="text-base font-bold">Heading 2</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Title")}>
                        <span className="text-xl font-semibold">Title</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Subtitle")}>
                        <span className="text-base text-muted-foreground">Subtitle</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Emphasis")}>
                        <span className="italic">Emphasis</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTextStyle("Strong")}>
                        <span className="font-bold">Strong</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        See more styles
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Create style
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Clear formatting
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}

              {activeTab === "insert" && (
                <>
                  <Button variant="tertiary">Table</Button>
                  <Button variant="tertiary">Picture</Button>
                  <Button variant="tertiary">Shapes</Button>
                  <Button variant="tertiary">Chart</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Header</Button>
                  <Button variant="tertiary">Footer</Button>
                  <Button variant="tertiary">Page Number</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Comment</Button>
                </>
              )}

              {activeTab === "layout" && (
                <>
                  <Button variant="tertiary">Margins</Button>
                  <Button variant="tertiary">Orientation</Button>
                  <Button variant="tertiary">Size</Button>
                  <Button variant="tertiary">Columns</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Breaks</Button>
                  <Button variant="tertiary">Line Numbers</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Indent</Button>
                  <Button variant="tertiary">Spacing</Button>
                </>
              )}

              {activeTab === "references" && (
                <>
                  <Button variant="tertiary">Table of Contents</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Footnotes</Button>
                  <Button variant="tertiary">Endnotes</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Citations</Button>
                </>
              )}

              {activeTab === "review" && (
                <>
                  <Button variant="tertiary">Spelling and Grammar</Button>
                  <Button variant="tertiary">Word Count</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Translate</Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <Button variant="tertiary">Comments</Button>
                </>
              )}

              {activeTab === "view" && (
                <>
                  <Button 
                    variant="tertiary" 
                    className={separatePages ? "bg-black/10" : ""}
                    onClick={() => setSeparatePages(!separatePages)}
                  >
                    Separate Pages
                  </Button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-muted-foreground px-2">Zoom</span>
                    <Button variant="tertiary" className="w-[70px] justify-between pl-2 pr-1.5">
                      <span>{zoomLevel}%</span>
                      <IconChevronDownSmall size={12} className="text-muted-foreground" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Document area */}
          <div 
            ref={documentAreaRef}
            className="relative flex-1 overflow-auto px-4 py-8"
            onMouseMove={handleDocumentAreaMouseMove}
            onMouseLeave={handleDocumentAreaMouseLeave}
          >
            <div className="mx-auto max-w-[816px] min-h-[1056px] bg-white shadow-[0px_0px_0px_1px_rgba(236,235,233,1)] p-[96px]">
              <h1 className="text-black text-[18px] font-bold text-center mb-6" style={{ fontFamily: getSelectedFontFamily() }}>
                RESIDENTIAL LEASE AGREEMENT
              </h1>
              
              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                This Residential Lease Agreement ("Agreement") is entered into as of this 15th day of January, 2026, by and between:
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>LANDLORD:</strong> Maximilian "Max" Fluffington III, a distinguished Siberian Husky of silver and white coat, residing at 742 Barkley Avenue, Emeryville, California 94608 (hereinafter referred to as "Landlord" or "Good Boy")
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>TENANT:</strong> Luna Moonhowler, an energetic Alaskan Husky of black and copper markings, currently of 1847 Treat Boulevard, Walnut Creek, California 94597 (hereinafter referred to as "Tenant" or "Very Good Girl")
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE I: PREMISES
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                Landlord hereby agrees to lease to Tenant the property located at 2847 Hollis Street, Unit 4B, Emeryville, California 94608 (the "Premises"), including one (1) bedroom with premium window access for neighborhood surveillance, one (1) bathroom with tile floors optimal for cooling during summer months, a living area with southern exposure suitable for extended sunbathing sessions, and a kitchen equipped with treat storage facilities.
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE II: TERM OF LEASE
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                The term of this Lease shall be for a period of twenty-four (24) months, commencing on February 1, 2026, and terminating on January 31, 2028, unless sooner terminated or extended pursuant to the terms hereof. This period has been calculated to encompass exactly two (2) complete shedding seasons per year, totaling four (4) major shedding events, also known as "Fur Explosions" or "The Fluffening."
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE III: RENT AND PAYMENT
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                Tenant agrees to pay Landlord monthly rent in the amount of two thousand three hundred dollars ($2,300.00), payable in advance on the first day of each calendar month. Payment may be rendered in U.S. currency, certified check, or the equivalent value in premium bacon treats (market rate applies, minimum quality grade: applewood smoked).
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE IV: FUR MANAGEMENT AND SHEDDING RESPONSIBILITIES
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>Section 4.1 - Acknowledgment of Shedding:</strong> Both parties acknowledge and accept that, as Huskies, they are blessed with magnificent double coats that shed prolifically. Tenant understands that the phrase "a little fur never hurt anyone" shall be the governing philosophy of this tenancy.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>Section 4.2 - Regular Maintenance:</strong> Tenant shall be responsible for weekly vacuuming of all floors, furniture, and any surfaces where fur has accumulated to a depth exceeding one-quarter inch (0.25"). Landlord agrees to provide one (1) Dyson Animal vacuum cleaner, pre-loaded with seventeen (17) replacement filters.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>Section 4.3 - Seasonal Shedding Events:</strong> During bi-annual "coat blow" periods (typically occurring in Spring and Fall), Tenant agrees to increase cleaning frequency to daily and shall not lodge complaints about fur tumbleweeds, regardless of size. Any fur accumulation resembling a "second dog" shall be addressed within forty-eight (48) hours.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>Section 4.4 - Shared Brushing Duties:</strong> Both parties agree to participate in mutual brushing sessions no less than twice weekly. The party being brushed shall remain reasonably still and resist the urge to dramatically flop over or initiate zoomies mid-session.
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE V: NOISE AND HOWLING PROVISIONS
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                Tenant acknowledges that the Premises are located within a residential building and agrees to limit excessive howling, awoo-ing, and dramatic vocalizations to the hours between 8:00 AM and 9:00 PM, except in cases of emergency (including but not limited to: mail carrier sightings, squirrel invasions, or the sound of treat bags opening anywhere within a three-block radius).
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: getSelectedFontFamily() }}>
                ARTICLE VI: MISCELLANEOUS PROVISIONS
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: getSelectedFontFamily() }}>
                <strong>6.1</strong> Tenant shall have unlimited access to the apartment's air conditioning system during summer months. <strong>6.2</strong> The couch is hereby designated as a communal napping zone. <strong>6.3</strong> Neither party shall judge the other for excessive treat consumption. <strong>6.4</strong> Snow days shall be celebrated with mandatory outdoor play sessions.
              </p>

              <p className="text-black text-[11px] leading-relaxed mt-8 mb-2" style={{ fontFamily: getSelectedFontFamily() }}>
                IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.
              </p>

              <div className="flex justify-between mt-12">
                <div className="text-black text-[11px]" style={{ fontFamily: getSelectedFontFamily() }}>
                  <p className="mb-8">_________________________</p>
                  <p><strong>Max Fluffington III</strong></p>
                  <p>Landlord</p>
                  <p className="text-[10px] italic mt-1">(paw print acceptable)</p>
                </div>
                <div className="text-black text-[11px]" style={{ fontFamily: getSelectedFontFamily() }}>
                  <p className="mb-8">_________________________</p>
                  <p><strong>Luna Moonhowler</strong></p>
                  <p>Tenant</p>
                  <p className="text-[10px] italic mt-1">(paw print acceptable)</p>
                </div>
              </div>
            </div>

            {/* Zoom Slider - hidden for now, change false to true to re-enable */}
            {false && <div
              ref={zoomSliderRef}
              className="fixed bottom-6 right-8 flex items-center gap-3 rounded-full bg-foreground/90 backdrop-blur-sm px-4 py-2.5 shadow-lg transition-all duration-300 ease-out"
              style={{ 
                opacity: Math.max(0.15, zoomSliderOpacity),
                transform: `scale(${0.95 + zoomSliderOpacity * 0.05})`,
              }}
              onMouseEnter={() => setZoomSliderOpacity(1)}
              onMouseLeave={(e) => {
                // Only fade out if we're leaving the slider area entirely
                const rect = e.currentTarget.getBoundingClientRect();
                const isNearby = 
                  e.clientX >= rect.left - 50 && 
                  e.clientX <= rect.right + 50 && 
                  e.clientY >= rect.top - 50 && 
                  e.clientY <= rect.bottom + 50;
                if (!isNearby) setZoomSliderOpacity(0);
              }}
            >
              <span className="text-xs font-medium text-background/70 select-none whitespace-nowrap">
                {zoomLevel}%
              </span>
              <input
                type="range"
                min="25"
                max="200"
                value={zoomLevel}
                onChange={(e) => handleZoomChange(Number(e.target.value))}
                className="w-24 h-1 appearance-none bg-background/20 rounded-full cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none 
                  [&::-webkit-slider-thumb]:w-3 
                  [&::-webkit-slider-thumb]:h-3 
                  [&::-webkit-slider-thumb]:rounded-full 
                  [&::-webkit-slider-thumb]:bg-background 
                  [&::-webkit-slider-thumb]:shadow-sm
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:duration-150
                  [&::-webkit-slider-thumb]:hover:scale-125
                  [&::-moz-range-thumb]:w-3 
                  [&::-moz-range-thumb]:h-3 
                  [&::-moz-range-thumb]:rounded-full 
                  [&::-moz-range-thumb]:bg-background 
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:shadow-sm"
              />
              <div className="flex gap-1">
                <button
                  onClick={() => handleZoomChange(Math.max(25, Number(zoomLevel) - 10))}
                  className="w-5 h-5 flex items-center justify-center text-background/60 hover:text-background rounded transition-colors text-sm font-medium"
                >
                  −
                </button>
                <button
                  onClick={() => handleZoomChange(Math.min(200, Number(zoomLevel) + 10))}
                  className="w-5 h-5 flex items-center justify-center text-background/60 hover:text-background rounded transition-colors text-sm font-medium"
                >
                  +
                </button>
              </div>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}
