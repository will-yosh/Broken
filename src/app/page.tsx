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
              <span className="text-sm font-medium">Residential Lease Agreement.docx</span>
              <IconPencil size={12} className="text-muted-foreground" />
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
            <div className="mx-auto max-w-[816px] min-h-[1056px] bg-white shadow-[0px_0px_0px_1px_rgba(236,235,233,1)] p-[96px]">
              <h1 className="text-black text-[18px] font-bold text-center mb-6" style={{ fontFamily: "Times New Roman, serif" }}>
                RESIDENTIAL LEASE AGREEMENT
              </h1>
              
              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                This Residential Lease Agreement ("Agreement") is entered into as of this 15th day of January, 2026, by and between:
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>LANDLORD:</strong> Maximilian "Max" Fluffington III, a distinguished Siberian Husky of silver and white coat, residing at 742 Barkley Avenue, Emeryville, California 94608 (hereinafter referred to as "Landlord" or "Good Boy")
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>TENANT:</strong> Luna Moonhowler, an energetic Alaskan Husky of black and copper markings, currently of 1847 Treat Boulevard, Walnut Creek, California 94597 (hereinafter referred to as "Tenant" or "Very Good Girl")
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE I: PREMISES
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                Landlord hereby agrees to lease to Tenant the property located at 2847 Hollis Street, Unit 4B, Emeryville, California 94608 (the "Premises"), including one (1) bedroom with premium window access for neighborhood surveillance, one (1) bathroom with tile floors optimal for cooling during summer months, a living area with southern exposure suitable for extended sunbathing sessions, and a kitchen equipped with treat storage facilities.
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE II: TERM OF LEASE
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                The term of this Lease shall be for a period of twenty-four (24) months, commencing on February 1, 2026, and terminating on January 31, 2028, unless sooner terminated or extended pursuant to the terms hereof. This period has been calculated to encompass exactly two (2) complete shedding seasons per year, totaling four (4) major shedding events, also known as "Fur Explosions" or "The Fluffening."
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE III: RENT AND PAYMENT
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                Tenant agrees to pay Landlord monthly rent in the amount of two thousand three hundred dollars ($2,300.00), payable in advance on the first day of each calendar month. Payment may be rendered in U.S. currency, certified check, or the equivalent value in premium bacon treats (market rate applies, minimum quality grade: applewood smoked).
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE IV: FUR MANAGEMENT AND SHEDDING RESPONSIBILITIES
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>Section 4.1 - Acknowledgment of Shedding:</strong> Both parties acknowledge and accept that, as Huskies, they are blessed with magnificent double coats that shed prolifically. Tenant understands that the phrase "a little fur never hurt anyone" shall be the governing philosophy of this tenancy.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>Section 4.2 - Regular Maintenance:</strong> Tenant shall be responsible for weekly vacuuming of all floors, furniture, and any surfaces where fur has accumulated to a depth exceeding one-quarter inch (0.25"). Landlord agrees to provide one (1) Dyson Animal vacuum cleaner, pre-loaded with seventeen (17) replacement filters.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>Section 4.3 - Seasonal Shedding Events:</strong> During bi-annual "coat blow" periods (typically occurring in Spring and Fall), Tenant agrees to increase cleaning frequency to daily and shall not lodge complaints about fur tumbleweeds, regardless of size. Any fur accumulation resembling a "second dog" shall be addressed within forty-eight (48) hours.
              </p>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>Section 4.4 - Shared Brushing Duties:</strong> Both parties agree to participate in mutual brushing sessions no less than twice weekly. The party being brushed shall remain reasonably still and resist the urge to dramatically flop over or initiate zoomies mid-session.
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE V: NOISE AND HOWLING PROVISIONS
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                Tenant acknowledges that the Premises are located within a residential building and agrees to limit excessive howling, awoo-ing, and dramatic vocalizations to the hours between 8:00 AM and 9:00 PM, except in cases of emergency (including but not limited to: mail carrier sightings, squirrel invasions, or the sound of treat bags opening anywhere within a three-block radius).
              </p>

              <h2 className="text-black text-[14px] font-bold mt-6 mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                ARTICLE VI: MISCELLANEOUS PROVISIONS
              </h2>

              <p className="text-black text-[11px] leading-relaxed mb-4" style={{ fontFamily: "Times New Roman, serif" }}>
                <strong>6.1</strong> Tenant shall have unlimited access to the apartment's air conditioning system during summer months. <strong>6.2</strong> The couch is hereby designated as a communal napping zone. <strong>6.3</strong> Neither party shall judge the other for excessive treat consumption. <strong>6.4</strong> Snow days shall be celebrated with mandatory outdoor play sessions.
              </p>

              <p className="text-black text-[11px] leading-relaxed mt-8 mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.
              </p>

              <div className="flex justify-between mt-12">
                <div className="text-black text-[11px]" style={{ fontFamily: "Times New Roman, serif" }}>
                  <p className="mb-8">_________________________</p>
                  <p><strong>Max Fluffington III</strong></p>
                  <p>Landlord</p>
                  <p className="text-[10px] italic mt-1">(paw print acceptable)</p>
                </div>
                <div className="text-black text-[11px]" style={{ fontFamily: "Times New Roman, serif" }}>
                  <p className="mb-8">_________________________</p>
                  <p><strong>Luna Moonhowler</strong></p>
                  <p>Tenant</p>
                  <p className="text-[10px] italic mt-1">(paw print acceptable)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
