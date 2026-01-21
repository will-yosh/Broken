"use client";

import { useState } from "react";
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
import { IconListBullets } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconListBullets";
import { IconNumberedList } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconNumberedList";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconCrossLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossLarge";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconPencil } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPencil";

export default function Editor() {
  const [activeTab, setActiveTab] = useState<"home" | "insert" | "layout">("home");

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
        <div className="flex w-[380px] shrink-0 flex-col rounded-lg bg-background shadow-sm border border-border/50 overflow-hidden">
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
        <div className="flex min-h-0 min-w-[600px] flex-1 flex-col rounded-lg bg-background shadow-sm border border-border/50 overflow-hidden">
          {/* Editor header */}
          <header className="flex items-center justify-between px-4 pt-3 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium">Stock Purchase Agreement 9.docx</span>
              <IconPencil size={12} className="text-muted-foreground" />
            </div>
            <div className="flex items-center gap-2">
              {/* Collapsed menu button - visible on small screens */}
              <button className="flex md:hidden size-8 items-center justify-center rounded hover:bg-muted">
                <IconDotGrid1x3Horizontal size={16} className="text-muted-foreground" />
              </button>
              {/* Full action buttons - hidden on small screens */}
              <Button variant="outline" size="sm" className="hidden md:flex">
                <IconPeopleAdd2 size={16} />
                Share
              </Button>
              <Button size="sm" className="hidden md:flex">
                <IconArrowInbox size={16} />
                Export
              </Button>
              <button className="flex size-8 items-center justify-center rounded hover:bg-muted ml-1">
                <IconCrossLarge size={16} className="text-muted-foreground" />
              </button>
            </div>
          </header>

          {/* Toolbar */}
          <div className="flex flex-col px-4 pb-2">
            {/* Tabs */}
            <div className="flex gap-4 px-2 ml-2">
              <button 
                onClick={() => setActiveTab("home")}
                className={`py-2 text-sm font-medium border-b ${activeTab === "home" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveTab("insert")}
                className={`py-2 text-sm font-medium border-b ${activeTab === "insert" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                Insert
              </button>
              <button 
                onClick={() => setActiveTab("layout")}
                className={`py-2 text-sm font-medium border-b ${activeTab === "layout" ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                Layout
              </button>
            </div>

            {/* Formatting toolbar */}
            <div className="flex h-[52px] min-h-[52px] items-center rounded-lg bg-[var(--bg-component)] px-2 overflow-x-auto">
              {activeTab === "home" && (
                <>
                  {/* Style dropdown */}
                  <button className="flex w-[107px] items-center gap-0.5 py-1.5 pl-2 pr-1.5 text-sm hover:bg-black/5 rounded">
                    <span className="flex-1">Paragraph</span>
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>

                  {/* Font dropdown */}
                  <button className="flex max-w-[128px] items-center gap-0.5 py-1.5 pl-2 pr-1.5 text-sm hover:bg-black/5 rounded">
                    <span className="flex-1 truncate">Times New Roman</span>
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>

                  {/* Size dropdown */}
                  <button className="flex min-w-[48px] items-center gap-0.5 py-1.5 pl-2 pr-1.5 text-sm hover:bg-black/5 rounded">
                    <span className="flex-1">11</span>
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Text formatting */}
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconBold size={16} />
                  </button>
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconItalic size={16} />
                  </button>
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconUnderline size={16} />
                  </button>
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconStrikeThrough size={16} />
                  </button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Color picker */}
                  <button className="flex w-12 items-center justify-between py-1.5 pl-2 pr-1.5 hover:bg-black/5 rounded">
                    <div className="size-3.5 rounded-full bg-foreground" />
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Lists */}
                  <button className="flex w-12 items-center justify-between py-1.5 pl-2 pr-1.5 hover:bg-black/5 rounded">
                    <IconListBullets size={16} />
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>
                  <button className="flex w-12 items-center justify-between py-1.5 pl-2 pr-1.5 hover:bg-black/5 rounded">
                    <IconNumberedList size={16} />
                    <IconChevronDownSmall size={12} className="text-muted-foreground" />
                  </button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Alignment */}
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconBarsThree2 size={16} />
                  </button>
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconAlignmentCenter size={16} />
                  </button>
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconAlignmentRight size={16} />
                  </button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>

                  {/* Link */}
                  <button className="flex size-8 items-center justify-center rounded hover:bg-black/5">
                    <IconChainLink3 size={16} />
                  </button>
                </>
              )}

              {activeTab === "insert" && (
                <>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Table
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Picture
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Shapes
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Chart
                  </button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Header
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Footer
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Page Number
                  </button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Comment
                  </button>
                </>
              )}

              {activeTab === "layout" && (
                <>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Margins
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Orientation
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Size
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Columns
                  </button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Breaks
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Line Numbers
                  </button>
                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-border" />
                  </div>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Indent
                  </button>
                  <button className="flex items-center gap-1.5 py-1.5 px-2 text-sm hover:bg-black/5 rounded">
                    Spacing
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Document area */}
          <div className="flex-1 overflow-auto px-4 py-8">
            <div className="mx-auto max-w-[816px] min-h-[1056px] bg-white shadow-sm border border-border/30 p-[96px]">
              {/* Document content would go here */}
              <p className="text-black text-[11px] leading-relaxed" style={{ fontFamily: "Times New Roman, serif" }}>
                {Array(50).fill("Placeholder").join(" ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
