"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import FontFamily from "@tiptap/extension-font-family";
import Highlight from "@tiptap/extension-highlight";
import { FontSize } from "@/lib/tiptap-extensions";
import { IconHomeOpen } from "@central-icons-react/round-filled-radius-2-stroke-2/IconHomeOpen";
import { IconFolder1 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconFolder1";
import { IconSettingsSliderHor } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconSettingsSliderHor";
import { IconCircleQuestionmark } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCircleQuestionmark";
import { IconPlusLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPlusLarge";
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
import { IconAlignmentJustify } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconAlignmentJustify";
import { IconChainLink3 } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChainLink3";
import { IconCheckmark2Small } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCheckmark2Small";
import { IconListBullets } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconListBullets";
import { IconNumberedList } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconNumberedList";
import { IconChevronDownSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDownSmall";
import { IconCrossLarge } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossLarge";
import { IconClock } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconClock";
import { IconPencil } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPencil";
import { IconStepBack } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStepBack";
import { IconStepForwards } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconStepForwards";
import { IconColorPalette } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconColorPalette";
import { IconChevronDoubleLeft } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDoubleLeft";
import { IconChevronDoubleRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronDoubleRight";
import { IconTextIndentLeft } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconTextIndentLeft";
import { IconTextIndentRight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconTextIndentRight";
import { IconParagraph } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconParagraph";
import { IconLineHeight } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLineHeight";
import { IconPageAdd } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconPageAdd";
import { IconLayoutWindow } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLayoutWindow";
import { IconImageSparkle } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconImageSparkle";
import { IconRuler } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconRuler";
import { IconLayoutColumn } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconLayoutColumn";
import { IconChevronLeftSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronLeftSmall";
import { IconChevronRightSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconChevronRightSmall";
import { IconCrossSmall } from "@central-icons-react/round-outlined-radius-2-stroke-2/IconCrossSmall";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

// Toolbar item interface for overflow tracking
interface ToolbarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  action?: () => void;
  isActive?: boolean;
  disabled?: boolean;
  type: "button" | "dropdown" | "separator" | "composite";
  shortcut?: string;
}

// Helper component for keyboard shortcut display
function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="ml-auto inline-flex items-center justify-center font-sans text-background/70">
      {children}
    </kbd>
  );
}

// Initial document content as HTML
const initialContent = `
<h1 style="text-align: center; font-size: 18px; font-weight: bold; margin-bottom: 24px;">RESIDENTIAL LEASE AGREEMENT</h1>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;">This Residential Lease Agreement ("Agreement") is entered into as of this 15th day of January, 2026, by and between:</p>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 8px;"><strong>LANDLORD:</strong> Maximilian "Max" Fluffington III, a distinguished Siberian Husky of silver and white coat, residing at 742 Barkley Avenue, Emeryville, California 94608 (hereinafter referred to as "Landlord" or "Good Boy")</p>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;"><strong>TENANT:</strong> Luna Moonhowler, an energetic Alaskan Husky of black and copper markings, currently of 1847 Treat Boulevard, Walnut Creek, California 94597 (hereinafter referred to as "Tenant" or "Very Good Girl")</p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE I: PREMISES</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;">Landlord hereby agrees to lease to Tenant the property located at 2847 Hollis Street, Unit 4B, Emeryville, California 94608 (the "Premises"), including one (1) bedroom with premium window access for neighborhood surveillance, one (1) bathroom with tile floors optimal for cooling during summer months, a living area with southern exposure suitable for extended sunbathing sessions, and a kitchen equipped with treat storage facilities.</p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE II: TERM OF LEASE</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;">The term of this Lease shall be for a period of twenty-four (24) months, commencing on February 1, 2026, and terminating on January 31, 2028, unless sooner terminated or extended pursuant to the terms hereof. <span data-suggestion="1" data-suggestion-type="deletion">This period has been calculated to encompass exactly two (2) complete shedding seasons per year, totaling four (4) major shedding events, also known as "Fur Explosions" or "The Fluffening."</span><span data-suggestion="1" data-suggestion-type="addition"> This two-year term allows for a comfortable settling-in period.</span></p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE III: RENT AND PAYMENT</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;">Tenant agrees to pay Landlord monthly rent in the amount of two thousand three hundred dollars ($2,300.00), payable in advance on the first day of each calendar month. Payment may be rendered in U.S. currency<span data-suggestion="2" data-suggestion-type="deletion">, certified check, or the equivalent value in premium bacon treats (market rate applies, minimum quality grade: applewood smoked)</span><span data-suggestion="2" data-suggestion-type="addition"> or certified check. We're flexible and happy to discuss alternative payment arrangements if needed</span>.</p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE IV: FUR MANAGEMENT AND SHEDDING RESPONSIBILITIES</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 8px;"><strong>Section 4.1 - Acknowledgment of Shedding:</strong> Both parties acknowledge and accept that, as Huskies, they are blessed with magnificent double coats that shed prolifically. Tenant understands that the phrase "a little fur never hurt anyone" shall be the governing philosophy of this tenancy.</p>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 8px;"><strong>Section 4.2 - Regular Maintenance:</strong> Tenant shall be responsible for weekly vacuuming of all floors, furniture, and any surfaces where fur has accumulated to a depth exceeding one-quarter inch (0.25"). Landlord agrees to provide one (1) Dyson Animal vacuum cleaner, pre-loaded with seventeen (17) replacement filters.</p>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 8px;"><strong>Section 4.3 - Seasonal Shedding Events:</strong> During bi-annual "coat blow" periods (typically occurring in Spring and Fall), Tenant agrees to increase cleaning frequency to daily and shall not lodge complaints about fur tumbleweeds, regardless of size. Any fur accumulation resembling a "second dog" shall be addressed within forty-eight (48) hours.</p>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;"><strong>Section 4.4 - Shared Brushing Duties:</strong> Both parties agree to participate in mutual brushing sessions no less than twice weekly. The party being brushed shall remain reasonably still and resist the urge to dramatically flop over or initiate zoomies mid-session.</p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE V: NOISE AND HOWLING PROVISIONS</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;">Tenant acknowledges that the Premises are located within a residential building and agrees to limit excessive howling, awoo-ing, and dramatic vocalizations to the hours between <span data-suggestion="3" data-suggestion-type="deletion">8:00 AM and 9:00 PM</span><span data-suggestion="3" data-suggestion-type="addition">9:00 AM and 8:00 PM on weekdays, and 10:00 AM to 9:00 PM on weekends</span>, except in cases of emergency (including but not limited to: mail carrier sightings, squirrel invasions, or the sound of treat bags opening anywhere within a three-block radius).</p>

<h2 style="font-size: 14px; font-weight: bold; margin-top: 24px; margin-bottom: 12px;">ARTICLE VI: MISCELLANEOUS PROVISIONS</h2>

<p style="font-size: 11px; line-height: 1.6; margin-bottom: 16px;"><strong>6.1</strong> Tenant shall have unlimited access to the apartment's air conditioning system during summer months. <strong>6.2</strong> The couch is hereby designated as a communal napping zone. <strong>6.3</strong> Neither party shall judge the other for excessive treat consumption. <strong>6.4</strong> Snow days shall be celebrated with mandatory outdoor play sessions.</p>

<p style="font-size: 11px; line-height: 1.6; margin-top: 32px; margin-bottom: 8px;">IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.</p>

<div style="display: flex; justify-content: space-between; margin-top: 48px;">
  <div style="font-size: 11px;">
    <p style="margin-bottom: 32px;">_________________________</p>
    <p><strong>Max Fluffington III</strong></p>
    <p>Landlord</p>
    <p style="font-size: 10px; font-style: italic; margin-top: 4px;">(paw print acceptable)</p>
  </div>
  <div style="font-size: 11px;">
    <p style="margin-bottom: 32px;">_________________________</p>
    <p><strong>Luna Moonhowler</strong></p>
    <p>Tenant</p>
    <p style="font-size: 10px; font-style: italic; margin-top: 4px;">(paw print acceptable)</p>
  </div>
</div>
`;

export default function Editor() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"home" | "insert" | "layout">("home");
  const [fontSize, setFontSize] = useState("11");
  const [isEditingFontSize, setIsEditingFontSize] = useState(false);
  const [zoomLevel, setZoomLevel] = useState("100");
  const [textStyle, setTextStyle] = useState("Normal");
  const [showParagraphMarks, setShowParagraphMarks] = useState(false);
  const [tableGridHover, setTableGridHover] = useState<{ rows: number; cols: number }>({ rows: 0, cols: 0 });
  const [selectedFont, setSelectedFont] = useState("Times New Roman");
  const [fileName, setFileName] = useState("Residential Lease Agreement");
  const fileExtension = ".docx";
  const [isEditingFileName, setIsEditingFileName] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [zoomSliderOpacity, setZoomSliderOpacity] = useState(0);
  const [isChatCollapsed, setIsChatCollapsed] = useState(false);
  const [bulletListStyle, setBulletListStyle] = useState<"disc" | "circle" | "square">("disc");
  const [orderedListStyle, setOrderedListStyle] = useState<"decimal" | "lower-alpha" | "upper-alpha" | "lower-roman" | "upper-roman">("decimal");
  const [lineHeight, setLineHeight] = useState<"1" | "1.15" | "1.5" | "2" | "2.5" | "3">("1.15");
  const [bulletDropdownOpen, setBulletDropdownOpen] = useState(false);
  const [orderedDropdownOpen, setOrderedDropdownOpen] = useState(false);
  const [overflowMenuOpen, setOverflowMenuOpen] = useState(false);
  const [marginSetting, setMarginSetting] = useState<"normal" | "narrow" | "moderate" | "wide" | "custom">("normal");
  const [columnSetting, setColumnSetting] = useState<"one" | "two" | "three" | "custom">("one");
  const [customColumnsDialogOpen, setCustomColumnsDialogOpen] = useState(false);
  const [customColumnCount, setCustomColumnCount] = useState("2");
  const [customColumnUnit, setCustomColumnUnit] = useState<"mm" | "cm" | "inch" | "point">("inch");
  const [isReviewMode, setIsReviewMode] = useState(true);
  const [currentSuggestionIndex, setCurrentSuggestionIndex] = useState(0);
  const [navigationDirection, setNavigationDirection] = useState<"left" | "right">("right");
  const [documentContent, setDocumentContent] = useState(initialContent);
  const [suggestions, setSuggestions] = useState([
    { id: 1, description: "Simplify lease term description" },
    { id: 2, description: "Make rent payment terms friendlier" },
    { id: 3, description: "Clarify noise provision hours" },
  ]);
  const [hiddenItemIds, setHiddenItemIds] = useState<Set<string>>(new Set());
  const [processingAction, setProcessingAction] = useState<"accept" | "reject" | null>(null);
  const [chatQuery, setChatQuery] = useState("");
  const [chatQueryFiles, setChatQueryFiles] = useState<{ id: string; name: string; type: "docx" | "xlsx" | "pdf"; size: string }[]>([]);

  // Load chat data from sessionStorage
  useEffect(() => {
    const chatDataStr = sessionStorage.getItem("chatData");
    if (chatDataStr) {
      try {
        const chatData = JSON.parse(chatDataStr);
        setChatQuery(chatData.query || "");
        setChatQueryFiles(chatData.files || []);
      } catch {
        // If no data, leave empty
      }
    }
  }, []);

  // Accept a suggestion - remove deletions and keep additions as normal text
  const acceptSuggestion = (suggestionId: number) => {
    setDocumentContent(prev => {
      // Create a temporary div to parse and manipulate the HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(prev, 'text/html');
      
      // Find all elements with this suggestion id
      const deletions = doc.querySelectorAll(`[data-suggestion="${suggestionId}"][data-suggestion-type="deletion"]`);
      const additions = doc.querySelectorAll(`[data-suggestion="${suggestionId}"][data-suggestion-type="addition"]`);
      
      // Remove deletions
      deletions.forEach(el => el.remove());
      
      // Keep additions but remove the styling and data attribute
      additions.forEach(el => {
        const text = el.textContent;
        const textNode = doc.createTextNode(text || '');
        el.parentNode?.replaceChild(textNode, el);
      });
      
      return doc.body.innerHTML;
    });
    
    // Remove the suggestion from the list
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
    
    // Navigate to next suggestion or close review mode
    setNavigationDirection("right");
    if (suggestions.length <= 1) {
      setIsReviewMode(false);
    } else if (currentSuggestionIndex >= suggestions.length - 1) {
      setCurrentSuggestionIndex(Math.max(0, suggestions.length - 2));
    }
  };

  // Reject a suggestion - remove additions and keep deletions as normal text
  const rejectSuggestion = (suggestionId: number) => {
    setDocumentContent(prev => {
      // Create a temporary div to parse and manipulate the HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(prev, 'text/html');
      
      // Find all elements with this suggestion id
      const deletions = doc.querySelectorAll(`[data-suggestion="${suggestionId}"][data-suggestion-type="deletion"]`);
      const additions = doc.querySelectorAll(`[data-suggestion="${suggestionId}"][data-suggestion-type="addition"]`);
      
      // Remove additions (the blue suggested text)
      additions.forEach(el => el.remove());
      
      // Keep deletions but remove the styling and data attribute (restore original text)
      deletions.forEach(el => {
        const text = el.textContent;
        const textNode = doc.createTextNode(text || '');
        el.parentNode?.replaceChild(textNode, el);
      });
      
      return doc.body.innerHTML;
    });
    
    // Remove the suggestion from the list
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
    
    // Navigate to next suggestion or close review mode
    setNavigationDirection("right");
    if (suggestions.length <= 1) {
      setIsReviewMode(false);
    } else if (currentSuggestionIndex >= suggestions.length - 1) {
      setCurrentSuggestionIndex(Math.max(0, suggestions.length - 2));
    }
  };

  // Accept all suggestions
  const acceptAllSuggestions = () => {
    setDocumentContent(prev => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(prev, 'text/html');
      
      // Process all suggestions
      suggestions.forEach(suggestion => {
        const deletions = doc.querySelectorAll(`[data-suggestion="${suggestion.id}"][data-suggestion-type="deletion"]`);
        const additions = doc.querySelectorAll(`[data-suggestion="${suggestion.id}"][data-suggestion-type="addition"]`);
        
        // Remove deletions
        deletions.forEach(el => el.remove());
        
        // Convert additions to plain text (remove styling)
        additions.forEach(el => {
          const text = el.textContent || '';
          const textNode = doc.createTextNode(text);
          el.parentNode?.replaceChild(textNode, el);
        });
      });
      
      return doc.body.innerHTML;
    });
    
    // Clear all suggestions and close review mode
    setSuggestions([]);
    setCurrentSuggestionIndex(0);
    setIsReviewMode(false);
  };

  // Reject all suggestions
  const rejectAllSuggestions = () => {
    setDocumentContent(prev => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(prev, 'text/html');
      
      // Process all suggestions
      suggestions.forEach(suggestion => {
        const deletions = doc.querySelectorAll(`[data-suggestion="${suggestion.id}"][data-suggestion-type="deletion"]`);
        const additions = doc.querySelectorAll(`[data-suggestion="${suggestion.id}"][data-suggestion-type="addition"]`);
        
        // Remove additions
        additions.forEach(el => el.remove());
        
        // Convert deletions to plain text (remove styling)
        deletions.forEach(el => {
          const text = el.textContent || '';
          const textNode = doc.createTextNode(text);
          el.parentNode?.replaceChild(textNode, el);
        });
      });
      
      return doc.body.innerHTML;
    });
    
    // Clear all suggestions and close review mode
    setSuggestions([]);
    setCurrentSuggestionIndex(0);
    setIsReviewMode(false);
  };

  const fontSizeInputRef = useRef<HTMLInputElement>(null);
  const fileNameInputRef = useRef<HTMLInputElement>(null);
  const documentAreaRef = useRef<HTMLDivElement>(null);
  const zoomSliderRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const toolbarItemsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const toolbarItemWidthsRef = useRef<Map<string, number>>(new Map());
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Initialize Tiptap editor
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Link.configure({
        openOnClick: false,
      }),
      TextStyle,
      Color,
      FontFamily,
      FontSize,
      Highlight,
    ],
    content: initialContent,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "outline-none min-h-full",
        style: `font-family: 'Times New Roman', Times, serif; color: #000;`,
      },
    },
  });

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

  const fontGroups = [
    {
      label: "Serif",
      fonts: [
        { name: "Times New Roman", family: "'Times New Roman', Times, serif" },
        { name: "Cambria", family: "Cambria, Georgia, serif" },
        { name: "Garamond", family: "Garamond, serif" },
        { name: "Georgia", family: "Georgia, serif" },
        { name: "Palatino Linotype", family: "'Palatino Linotype', 'Book Antiqua', Palatino, serif" },
      ],
    },
    {
      label: "Sans Serif",
      fonts: [
        { name: "Calibri", family: "Calibri, sans-serif" },
        { name: "Arial", family: "Arial, Helvetica, sans-serif" },
        { name: "Helvetica", family: "Helvetica, Arial, sans-serif" },
        { name: "Segoe UI", family: "'Segoe UI', Tahoma, Geneva, sans-serif" },
        { name: "Verdana", family: "Verdana, Geneva, sans-serif" },
      ],
    },
    {
      label: "Monospace",
      fonts: [
        { name: "Courier New", family: "'Courier New', Courier, monospace" },
        { name: "Consolas", family: "Consolas, 'Courier New', monospace" },
      ],
    },
  ];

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

  // Scroll to selected suggestion when navigating (only if out of view)
  useEffect(() => {
    if (isReviewMode && suggestions[currentSuggestionIndex]) {
      const suggestionId = suggestions[currentSuggestionIndex].id;
      const element = document.querySelector(`[data-suggestion="${suggestionId}"]`);
      const container = documentAreaRef.current;
      if (element && container) {
        const elementRect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const isInView = elementRect.top >= containerRect.top && elementRect.bottom <= containerRect.bottom;
        if (!isInView) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }, [currentSuggestionIndex, isReviewMode, suggestions]);

  // ResizeObserver to track which toolbar items overflow
  useEffect(() => {
    const toolbar = toolbarRef.current;
    if (!toolbar) return;

    // Define the order of items (same order as in JSX)
    const itemOrder = [
      'undo', 'redo', 'sep1', 'zoom', 'sep2', 'font', 'fontSize', 'sep3',
      'bold', 'italic', 'underline', 'strikethrough', 'sep4', 'color', 'sep5',
      'lineHeight', 'sep5b', 'bulletList', 'orderedList', 'sep6',
      'alignLeft', 'alignCenter', 'alignRight', 'alignJustify', 'sep7', 'outdent', 'indent', 'sep8', 'link', 'sep9', 'style',
      'sep10', 'paragraph'
    ];

    // Measure and store all item widths when they are visible
    const measureItemWidths = () => {
      toolbarItemsRef.current.forEach((element, id) => {
        // Only measure if element is not hidden and we haven't stored width yet
        if (!element.classList.contains('hidden')) {
          const width = element.getBoundingClientRect().width;
          if (width > 0) {
            toolbarItemWidthsRef.current.set(id, width);
          }
        }
      });
    };

    const calculateHiddenItems = () => {
      // Find the toolbar items container
      const itemsContainer = toolbar.querySelector('[data-toolbar-items]');
      if (!itemsContainer) return;
      
      const containerWidth = itemsContainer.getBoundingClientRect().width;
      const overflowButtonWidth = 40; // Reserve space for overflow button
      const availableWidth = containerWidth - overflowButtonWidth;
      
      // Measure any visible items we haven't measured yet
      measureItemWidths();
      
      const newHiddenIds = new Set<string>();
      let currentWidth = 0;
      
      // Calculate which items overflow based on stored widths
      for (const id of itemOrder) {
        const width = toolbarItemWidthsRef.current.get(id) || 0;
        currentWidth += width;
        
        if (currentWidth > availableWidth) {
          newHiddenIds.add(id);
        }
      }
      
      setHiddenItemIds(newHiddenIds);
    };

    // Use ResizeObserver to watch the toolbar container
    const resizeObserver = new ResizeObserver(() => {
      calculateHiddenItems();
    });

    resizeObserver.observe(toolbar);
    
    // Also observe the items container directly
    const itemsContainer = toolbar.querySelector('[data-toolbar-items]');
    if (itemsContainer) {
      resizeObserver.observe(itemsContainer);
    }
    
    // Also listen to window resize events for additional coverage
    const handleWindowResize = () => {
      calculateHiddenItems();
    };
    window.addEventListener('resize', handleWindowResize);
    
    // Initial measurement and calculation after a short delay to ensure refs are set
    const timeoutId = setTimeout(() => {
      measureItemWidths();
      calculateHiddenItems();
    }, 50);
    // Also recalculate shortly after in case layout shifts
    const timeoutId2 = setTimeout(calculateHiddenItems, 200);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
      clearTimeout(timeoutId);
      clearTimeout(timeoutId2);
    };
  }, [activeTab]);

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

  // Toolbar action handlers
  const handleBold = () => {
    editor?.chain().focus().toggleBold().run();
  };

  const handleItalic = () => {
    editor?.chain().focus().toggleItalic().run();
  };

  const handleUnderline = () => {
    editor?.chain().focus().toggleUnderline().run();
  };

  const handleStrikethrough = () => {
    editor?.chain().focus().toggleStrike().run();
  };

  const handleAlignLeft = () => {
    editor?.chain().focus().setTextAlign("left").run();
  };

  const handleAlignCenter = () => {
    editor?.chain().focus().setTextAlign("center").run();
  };

  const handleAlignRight = () => {
    editor?.chain().focus().setTextAlign("right").run();
  };

  const handleAlignJustify = () => {
    editor?.chain().focus().setTextAlign("justify").run();
  };

  const handleBulletList = () => {
    if (!editor) return;
    editor.chain().focus().toggleBulletList().run();
  };

  const handleOrderedList = () => {
    if (!editor) return;
    editor.chain().focus().toggleOrderedList().run();
  };

  const handleBulletListStyle = (style: "disc" | "circle" | "square") => {
    setBulletListStyle(style);
    setBulletDropdownOpen(false);
    if (!editor) return;
    // If not in a bullet list, create one first
    if (!editor.isActive("bulletList")) {
      editor.chain().focus().toggleBulletList().run();
    }
  };

  const handleOrderedListStyle = (style: "decimal" | "lower-alpha" | "upper-alpha" | "lower-roman" | "upper-roman") => {
    setOrderedListStyle(style);
    setOrderedDropdownOpen(false);
    if (!editor) return;
    // If not in an ordered list, create one first
    if (!editor.isActive("orderedList")) {
      editor.chain().focus().toggleOrderedList().run();
    }
  };

  const handleUndo = () => {
    editor?.chain().focus().undo().run();
  };

  const handleRedo = () => {
    editor?.chain().focus().redo().run();
  };

  const handleFontChange = (fontName: string) => {
    setSelectedFont(fontName);
    const font = fontGroups.flatMap(g => g.fonts).find(f => f.name === fontName);
    if (font && editor) {
      editor.chain().focus().setFontFamily(font.family).run();
    }
  };

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
    if (editor) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (editor.chain().focus() as any).setFontSize(`${size}pt`).run();
    }
  };

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    editor?.chain().focus().setColor(color).run();
  };

  const handleLink = () => {
    const url = window.prompt("Enter URL:");
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const handleStyleChange = (style: string) => {
    setTextStyle(style);
    if (!editor) return;

    switch (style) {
      case "Normal":
        editor.chain().focus().setParagraph().run();
        break;
      case "Heading 1":
        editor.chain().focus().toggleHeading({ level: 1 }).run();
        break;
      case "Heading 2":
        editor.chain().focus().toggleHeading({ level: 2 }).run();
        break;
      case "Title":
        editor.chain().focus().toggleHeading({ level: 1 }).run();
        break;
      case "Subtitle":
        editor.chain().focus().toggleHeading({ level: 2 }).run();
        break;
      default:
        editor.chain().focus().setParagraph().run();
    }
  };

  // Check active states
  const isBold = editor?.isActive("bold") ?? false;
  const isItalic = editor?.isActive("italic") ?? false;
  const isUnderline = editor?.isActive("underline") ?? false;
  const isStrikethrough = editor?.isActive("strike") ?? false;
  const isAlignLeft = editor?.isActive({ textAlign: "left" }) ?? true;
  const isAlignCenter = editor?.isActive({ textAlign: "center" }) ?? false;
  const isAlignRight = editor?.isActive({ textAlign: "right" }) ?? false;
  const isAlignJustify = editor?.isActive({ textAlign: "justify" }) ?? false;
  const isBulletList = editor?.isActive("bulletList") ?? false;
  const isOrderedList = editor?.isActive("orderedList") ?? false;

  // Ref callback for toolbar items
  const setToolbarItemRef = useCallback((id: string) => (el: HTMLDivElement | null) => {
    if (el) {
      toolbarItemsRef.current.set(id, el);
    } else {
      toolbarItemsRef.current.delete(id);
    }
  }, []);

  // Define toolbar items for overflow menu
  const homeToolbarItems: ToolbarItem[] = useMemo(() => [
    { id: "undo", label: "Undo", icon: <IconStepBack size={16} />, action: handleUndo, disabled: !editor?.can().undo(), type: "button", shortcut: "⌘Z" },
    { id: "redo", label: "Redo", icon: <IconStepForwards size={16} />, action: handleRedo, disabled: !editor?.can().redo(), type: "button", shortcut: "⌘⇧Z" },
    { id: "sep1", label: "", type: "separator" },
    { id: "zoom", label: `${zoomLevel}%`, type: "dropdown" },
    { id: "sep2", label: "", type: "separator" },
    { id: "font", label: selectedFont, type: "dropdown" },
    { id: "fontSize", label: `${fontSize}pt`, type: "composite" },
    { id: "sep3", label: "", type: "separator" },
    { id: "bold", label: "Bold", icon: <IconBold size={16} />, action: handleBold, isActive: isBold, type: "button", shortcut: "⌘B" },
    { id: "italic", label: "Italic", icon: <IconItalic size={16} />, action: handleItalic, isActive: isItalic, type: "button", shortcut: "⌘I" },
    { id: "underline", label: "Underline", icon: <IconUnderline size={16} />, action: handleUnderline, isActive: isUnderline, type: "button", shortcut: "⌘U" },
    { id: "strikethrough", label: "Strikethrough", icon: <IconStrikeThrough size={16} />, action: handleStrikethrough, isActive: isStrikethrough, type: "button", shortcut: "⌘⇧S" },
    { id: "sep4", label: "", type: "separator" },
    { id: "color", label: "Text color", type: "dropdown" },
    { id: "sep5", label: "", type: "separator" },
    { id: "lineHeight", label: "Line height", icon: <IconLineHeight size={16} />, type: "dropdown" },
    { id: "sep5b", label: "", type: "separator" },
    { id: "bulletList", label: "Bullet list", icon: <IconListBullets size={16} />, action: handleBulletList, isActive: isBulletList, type: "composite", shortcut: "⌘⇧8" },
    { id: "orderedList", label: "Numbered list", icon: <IconNumberedList size={16} />, action: handleOrderedList, isActive: isOrderedList, type: "composite", shortcut: "⌘⇧7" },
    { id: "sep6", label: "", type: "separator" },
    { id: "alignLeft", label: "Align left", icon: <IconBarsThree2 size={16} />, action: handleAlignLeft, isActive: isAlignLeft, type: "button", shortcut: "⌘⇧L" },
    { id: "alignCenter", label: "Align center", icon: <IconAlignmentCenter size={16} />, action: handleAlignCenter, isActive: isAlignCenter, type: "button", shortcut: "⌘⇧E" },
    { id: "alignRight", label: "Align right", icon: <IconAlignmentRight size={16} />, action: handleAlignRight, isActive: isAlignRight, type: "button", shortcut: "⌘⇧R" },
    { id: "alignJustify", label: "Justify", icon: <IconAlignmentJustify size={16} />, action: handleAlignJustify, isActive: isAlignJustify, type: "button", shortcut: "⌘⇧J" },
    { id: "sep7", label: "", type: "separator" },
    { id: "outdent", label: "Decrease indent", icon: <IconTextIndentLeft size={16} />, action: () => editor?.chain().focus().liftListItem('listItem').run(), type: "button", shortcut: "⌘[" },
    { id: "indent", label: "Increase indent", icon: <IconTextIndentRight size={16} />, action: () => editor?.chain().focus().sinkListItem('listItem').run(), type: "button", shortcut: "⌘]" },
    { id: "sep8", label: "", type: "separator" },
    { id: "link", label: "Insert link", icon: <IconChainLink3 size={16} />, action: handleLink, isActive: editor?.isActive("link"), type: "button", shortcut: "⌘K" },
    { id: "sep9", label: "", type: "separator" },
    { id: "style", label: textStyle, type: "dropdown" },
    { id: "sep10", label: "", type: "separator" },
    { id: "paragraph", label: "Show paragraph marks", icon: <IconParagraph size={16} />, action: () => setShowParagraphMarks(!showParagraphMarks), isActive: showParagraphMarks, type: "button" },
  ], [editor, zoomLevel, selectedFont, fontSize, isBold, isItalic, isUnderline, isStrikethrough, isBulletList, isOrderedList, isAlignLeft, isAlignCenter, isAlignRight, isAlignJustify, textStyle, showParagraphMarks, handleUndo, handleRedo, handleBold, handleItalic, handleUnderline, handleStrikethrough, handleBulletList, handleOrderedList, handleAlignLeft, handleAlignCenter, handleAlignRight, handleAlignJustify, handleLink]);

  // Get hidden items that can be shown in overflow menu (button and composite types with actions)
  const hiddenActionItems = useMemo(() => {
    return homeToolbarItems.filter(item => 
      hiddenItemIds.has(item.id) && 
      (item.type === "button" || item.type === "composite") && 
      item.action &&
      item.icon
    );
  }, [homeToolbarItems, hiddenItemIds]);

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
              <button className="flex size-9 items-center justify-center rounded-md border border-border bg-background hover:bg-black/5">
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
                  onClick={() => router.push('/')}
                  className="flex size-9 items-center justify-center rounded-md bg-[var(--neutral-200)]"
                >
                  <IconHomeOpen size={16} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Home</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                  <IconSquareCursor size={16} className="text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Workflows</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex size-9 items-center justify-center rounded-md hover:bg-black/10">
                  <IconClock size={16} className="text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Recents</TooltipContent>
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
              <TooltipContent side="right">Knowledge</TooltipContent>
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

      {/* Main content */}
      <div className="flex min-h-0 flex-1 gap-2.5 py-2.5 pr-2.5 pl-1 overflow-hidden">
        {/* Chat pane */}
        {!isChatCollapsed && (
        <div className="flex w-[320px] shrink-0 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          {/* Chat header */}
          <header className="flex items-center justify-between px-2.5 py-3 min-h-[56px]">
            <div className="flex items-center">
              <button 
                onClick={() => router.push("/")}
                className="flex size-8 items-center justify-center rounded-md hover:bg-muted"
              >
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
            {chatQuery ? (
              <div className="flex flex-col gap-4">
                {/* User Message */}
                <div className="flex flex-col items-end gap-1">
                  {/* Attached files chips */}
                  {chatQueryFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1 justify-end">
                      {chatQueryFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-1 bg-white border border-[#ecebe9] rounded-md px-1.5 py-0.5"
                        >
                          <img 
                            src={file.type === "docx" ? "https://www.figma.com/api/mcp/asset/fbfebeab-a971-46f9-be47-d176859728c7" : 
                                 file.type === "xlsx" ? "https://www.figma.com/api/mcp/asset/d2762b7c-bf2a-46b8-b27f-94e2dece37dd" : 
                                 "https://www.figma.com/api/mcp/asset/ed4f25f3-a4d9-4588-b922-ab5bc03b69c6"} 
                            alt="" 
                            className="w-3 h-3" 
                          />
                          <span className="text-[10px] font-medium text-[#524f49] truncate max-w-[100px]">
                            {file.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Message bubble */}
                  <div className="bg-[#f6f5f4] rounded-xl px-3 py-2 max-w-full">
                    <p className="text-sm text-[#100f0c]">{chatQuery}</p>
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
        </div>
        )}

        {/* Editor pane */}
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col rounded-lg bg-background shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08),0px_0px_0px_0.5px_#ECEBE9] overflow-hidden">
          {/* Early Access Banner */}
          <div className="flex items-center justify-center bg-[#dee3e3] py-1.5 text-xs font-medium text-[#1e6a71]">
            This feature is in Early Access. Some functionality may be incomplete or change.
          </div>
          {/* Editor header */}
          <header className="flex items-center justify-between px-2 pt-2 pb-2">
            <div className="flex items-center gap-1.5">
              {/* Collapse/Expand chat button */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setIsChatCollapsed(!isChatCollapsed)}
                    className="size-8"
                  >
                    {isChatCollapsed ? (
                      <IconChevronDoubleRight size={16} />
                    ) : (
                      <IconChevronDoubleLeft size={16} />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {isChatCollapsed ? "Show thread" : "Hide thread"}
                </TooltipContent>
              </Tooltip>
              {/* Word document icon */}
              <div className="flex size-[20px] shrink-0 items-center justify-center rounded-[4px] bg-[rgba(21,93,252,0.06)] mr-[-2px]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 3H10" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M2 6H10" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M2 9H7" stroke="#155DFC" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              {isEditingFileName ? (
                <div className="flex items-center ml-0.5">
                  <input
                    ref={fileNameInputRef}
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    onBlur={() => {
                      setIsEditingFileName(false);
                      if (!fileName.trim()) setFileName("Untitled");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setIsEditingFileName(false);
                        if (!fileName.trim()) setFileName("Untitled");
                      }
                      if (e.key === "Escape") {
                        setIsEditingFileName(false);
                      }
                    }}
                    size={Math.max(fileName.length, 10)}
                    className="text-sm font-medium bg-transparent outline-none ring-1 ring-foreground/50 rounded px-1.5 py-0.5"
                  />
                  <span className="text-sm text-muted-foreground">{fileExtension}</span>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditingFileName(true)}
                  className="flex items-center gap-1.5 rounded-md px-1.5 py-1 ml-0.5 -ml-1 hover:bg-black/5 transition-colors"
                >
                  <span className="text-sm font-medium">{fileName}<span className="text-muted-foreground">{fileExtension}</span></span>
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
              </div>
            </div>

            {/* Formatting toolbar */}
            <div ref={toolbarRef} className="relative flex h-[52px] min-h-[52px] items-center rounded-lg bg-[var(--bg-component)] px-2">
              {activeTab === "home" && (
                <>
                  {/* Toolbar items container */}
                  <div data-toolbar-items className="flex items-center flex-1 mr-1">
                    {/* Undo/Redo */}
                    <div ref={setToolbarItemRef("undo")} className={cn("shrink-0", hiddenItemIds.has("undo") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            onClick={handleUndo}
                            disabled={!editor?.can().undo()}
                          >
                            <IconStepBack size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Undo <Kbd>⌘Z</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("redo")} className={cn("shrink-0", hiddenItemIds.has("redo") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon" 
                            onClick={handleRedo}
                            disabled={!editor?.can().redo()}
                          >
                            <IconStepForwards size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Redo <Kbd>⌘⇧Z</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep1")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep1") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Zoom level dropdown */}
                    <div ref={setToolbarItemRef("zoom")} className={cn("shrink-0", hiddenItemIds.has("zoom") && "hidden")}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="tertiary" className="w-[62px] justify-between gap-0.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                            <span>{zoomLevel}%</span>
                            <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="min-w-[70px]">
                          {[50, 75, 90, 100, 125, 150, 200].map((zoom) => (
                            <DropdownMenuItem 
                              key={zoom} 
                              onClick={() => setZoomLevel(String(zoom))}
                              className="flex items-center justify-between"
                            >
                              <span>{zoom}%</span>
                              {zoomLevel === String(zoom) && (
                                <IconCheckmark2Small size={14} className="text-muted-foreground" />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div ref={setToolbarItemRef("sep2")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep2") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Font dropdown */}
                    <div ref={setToolbarItemRef("font")} className={cn("shrink-0", hiddenItemIds.has("font") && "hidden")}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="tertiary" className="w-[160px] justify-between gap-0.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                            <span className="flex-1 truncate text-left">{selectedFont}</span>
                            <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-[200px]">
                          {fontGroups.map((group, groupIndex) => (
                            <div key={group.label}>
                              {groupIndex > 0 && <DropdownMenuSeparator />}
                              <DropdownMenuLabel className="text-xs text-muted-foreground">{group.label}</DropdownMenuLabel>
                              {group.fonts.map((font) => (
                                <DropdownMenuItem 
                                  key={font.name} 
                                  onClick={() => handleFontChange(font.name)}
                                  className="flex items-center justify-between"
                                >
                                  <span style={{ fontFamily: font.family }}>{font.name}</span>
                                  {selectedFont === font.name && (
                                    <IconCheckmark2Small size={14} className="text-muted-foreground" />
                                  )}
                                </DropdownMenuItem>
                              ))}
                            </div>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Font size input */}
                    <div ref={setToolbarItemRef("fontSize")} className={cn("flex h-8 items-center shrink-0 rounded-lg hover:bg-black/[0.04] transition-colors", hiddenItemIds.has("fontSize") && "hidden")}>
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
                            handleFontSizeChange(fontSize || "11");
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              setIsEditingFontSize(false);
                              if (!fontSize || parseInt(fontSize) < 1) setFontSize("11");
                              handleFontSizeChange(fontSize || "11");
                            }
                            if (e.key === "Escape") {
                              setIsEditingFontSize(false);
                            }
                          }}
                          className="h-8 w-[34px] bg-transparent pl-2 text-sm font-medium outline-none cursor-text ring-1 ring-foreground/50 rounded-md"
                        />
                      ) : (
                        <button 
                          className="h-8 w-[34px] pl-2 text-sm font-medium cursor-text text-left rounded-l-lg hover:bg-black/[0.06] transition-colors"
                          onClick={() => setIsEditingFontSize(true)}
                        >
                          {fontSize}
                        </button>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="h-8 w-6 flex items-center justify-center cursor-pointer hover:bg-black/[0.06] rounded-r-lg transition-colors">
                            <IconChevronDownSmall size={12} className="text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" alignOffset={-34} className="min-w-[60px]">
                          {[8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 26, 28, 36, 48, 72].map((size) => (
                            <DropdownMenuItem 
                              key={size} 
                              onClick={() => handleFontSizeChange(String(size))}
                              className="flex items-center justify-between"
                            >
                              <span>{size}</span>
                              {fontSize === String(size) && (
                                <IconCheckmark2Small size={14} className="text-muted-foreground" />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div ref={setToolbarItemRef("sep3")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep3") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Text formatting */}
                    <div ref={setToolbarItemRef("bold")} className={cn("shrink-0", hiddenItemIds.has("bold") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isBold ? "bg-black/10" : ""}
                            onClick={handleBold}
                          >
                            <IconBold size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Bold <Kbd>⌘B</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("italic")} className={cn("shrink-0", hiddenItemIds.has("italic") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isItalic ? "bg-black/10" : ""}
                            onClick={handleItalic}
                          >
                            <IconItalic size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Italic <Kbd>⌘I</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("underline")} className={cn("shrink-0", hiddenItemIds.has("underline") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isUnderline ? "bg-black/10" : ""}
                            onClick={handleUnderline}
                          >
                            <IconUnderline size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Underline <Kbd>⌘U</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("strikethrough")} className={cn("shrink-0", hiddenItemIds.has("strikethrough") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isStrikethrough ? "bg-black/10" : ""}
                            onClick={handleStrikethrough}
                          >
                            <IconStrikeThrough size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Strikethrough <Kbd>⌘⇧S</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep4")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep4") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Color picker */}
                    <div ref={setToolbarItemRef("color")} className={cn("shrink-0", hiddenItemIds.has("color") && "hidden")}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="tertiary" className="w-12 justify-between pl-2 pr-1.5 data-[state=open]:bg-black/10">
                            <div className="size-3.5 rounded-full" style={{ backgroundColor: selectedColor }} />
                            <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-[180px]">
                          {colorOptions.map((color) => (
                            <DropdownMenuItem
                              key={color.value}
                              onClick={() => handleColorChange(color.value)}
                              className="flex items-center gap-2.5"
                            >
                              <div
                                className="size-4 rounded-full shrink-0 ring-1 ring-black/10"
                                style={{ backgroundColor: color.value }}
                              />
                              <span style={{ color: color.value }}>{color.name}</span>
                              {selectedColor === color.value && (
                                <IconCheckmark2Small size={14} className="ml-auto text-muted-foreground" />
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
                    </div>

                    <div ref={setToolbarItemRef("sep5")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep5") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Line Height */}
                    <div ref={setToolbarItemRef("lineHeight")} className={cn("shrink-0", hiddenItemIds.has("lineHeight") && "hidden")}>
                      <DropdownMenu>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <DropdownMenuTrigger asChild>
                              <Button variant="tertiary" size="icon" className="data-[state=open]:bg-black/10">
                                <IconLineHeight size={16} />
                              </Button>
                            </DropdownMenuTrigger>
                          </TooltipTrigger>
                          <TooltipContent side="bottom">
                            Line spacing
                          </TooltipContent>
                        </Tooltip>
                        <DropdownMenuContent align="start" className="w-[140px]">
                          <DropdownMenuLabel>Line spacing</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {(["1", "1.15", "1.5", "2", "2.5", "3"] as const).map((value) => (
                            <DropdownMenuItem 
                              key={value}
                              onClick={() => setLineHeight(value)}
                              className="flex items-center justify-between"
                            >
                              <span>{value}</span>
                              {lineHeight === value && (
                                <IconCheckmark2Small size={14} className="text-muted-foreground" />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div ref={setToolbarItemRef("sep5b")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep5b") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Lists - Split Buttons */}
                    {/* Bullet List Split Button */}
                    <div ref={setToolbarItemRef("bulletList")} className={cn("shrink-0", hiddenItemIds.has("bulletList") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className={`group flex h-8 items-center rounded-lg transition-colors ${isBulletList ? "bg-black/10" : "hover:bg-black/[0.04]"}`}>
                            <button
                              onClick={handleBulletList}
                              className={`flex h-8 w-8 items-center justify-center rounded-l-lg transition-colors ${isBulletList ? "" : "hover:bg-black/[0.06]"}`}
                            >
                              <IconListBullets size={16} />
                            </button>
                            <DropdownMenu open={bulletDropdownOpen} onOpenChange={setBulletDropdownOpen}>
                              <DropdownMenuTrigger asChild>
                                <button className={`flex h-8 w-6 items-center justify-center cursor-pointer rounded-r-lg transition-colors ${isBulletList ? "" : "hover:bg-black/[0.06]"}`}>
                                  <IconChevronDownSmall size={12} className="text-muted-foreground" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="start" alignOffset={-28} className="w-[180px]">
                                <DropdownMenuLabel>Bullet style</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={() => handleBulletListStyle("disc")}
                                  className="flex items-center gap-3"
                                >
                                  <span className="w-4 text-center text-base">•</span>
                                  <span>Disc</span>
                                  {bulletListStyle === "disc" && (
                                    <IconCheckmark2Small size={14} className="ml-auto text-muted-foreground" />
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleBulletListStyle("circle")}
                                  className="flex items-center gap-3"
                                >
                                  <span className="w-4 text-center text-base">○</span>
                                  <span>Circle</span>
                                  {bulletListStyle === "circle" && (
                                    <IconCheckmark2Small size={14} className="ml-auto text-muted-foreground" />
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleBulletListStyle("square")}
                                  className="flex items-center gap-3"
                                >
                                  <span className="w-4 text-center text-base">▪</span>
                                  <span>Square</span>
                                  {bulletListStyle === "square" && (
                                    <IconCheckmark2Small size={14} className="ml-auto text-muted-foreground" />
                                  )}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Bullet list <Kbd>⌘⇧8</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    {/* Ordered List Split Button */}
                    <div ref={setToolbarItemRef("orderedList")} className={cn("shrink-0", hiddenItemIds.has("orderedList") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className={`group flex h-8 items-center rounded-lg transition-colors ${isOrderedList ? "bg-black/10" : "hover:bg-black/[0.04]"}`}>
                            <button
                              onClick={handleOrderedList}
                              className={`flex h-8 w-8 items-center justify-center rounded-l-lg transition-colors ${isOrderedList ? "" : "hover:bg-black/[0.06]"}`}
                            >
                              <IconNumberedList size={16} />
                            </button>
                            <DropdownMenu open={orderedDropdownOpen} onOpenChange={setOrderedDropdownOpen}>
                              <DropdownMenuTrigger asChild>
                                <button className={`flex h-8 w-6 items-center justify-center cursor-pointer rounded-r-lg transition-colors ${isOrderedList ? "" : "hover:bg-black/[0.06]"}`}>
                                  <IconChevronDownSmall size={12} className="text-muted-foreground" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="start" alignOffset={-28} className="p-4">
                                <div className="grid grid-cols-3 gap-3">
                                  {/* Style 1: 1. a. b. i. 2. */}
                                  <button
                                    onClick={() => {
                                      handleOrderedListStyle("decimal");
                                      setOrderedDropdownOpen(false);
                                    }}
                                    className="w-[118px] h-[128px] rounded-sm border border-border overflow-hidden hover:bg-bg-base-hover transition-colors relative"
                                  >
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[17px]">1.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[37px]">a.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[57px]">b.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[34px] top-[77px]">i.</span>
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[96px]">2.</span>
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[21px] w-[70px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-10 rounded-[1px] top-[41px] w-[62px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-10 rounded-[1px] top-[61px] w-[62px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-12 rounded-[1px] top-[81px] w-[54px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[100px] w-[70px]" />
                                  </button>
                                  {/* Style 2: 1. 1.1 1.2 1.2.1 2. */}
                                  <button
                                    onClick={() => {
                                      handleOrderedListStyle("decimal");
                                      setOrderedDropdownOpen(false);
                                    }}
                                    className="w-[118px] h-[128px] rounded-sm border border-border overflow-hidden hover:bg-bg-base-hover transition-colors relative"
                                  >
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[17px]">1.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[37px]">1.1</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[57px]">1.2</span>
                                    <span className="absolute text-xs text-muted-foreground left-[34px] top-[77px]">1.2.1</span>
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[96px]">2.</span>
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[21px] w-[70px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[43px] rounded-[1px] top-[41px] w-[59px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[43px] rounded-[1px] top-[61px] w-[59px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[60px] rounded-[1px] top-[81px] w-[42px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[100px] w-[70px]" />
                                  </button>
                                  {/* Style 3: 1) a) b) i) 2) */}
                                  <button
                                    onClick={() => {
                                      handleOrderedListStyle("decimal");
                                      setOrderedDropdownOpen(false);
                                    }}
                                    className="w-[118px] h-[128px] rounded-sm border border-border overflow-hidden hover:bg-bg-base-hover transition-colors relative"
                                  >
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[17px]">1)</span>
                                    <span className="absolute text-xs text-muted-foreground left-[26px] top-[37px]">a)</span>
                                    <span className="absolute text-xs text-muted-foreground left-[26px] top-[57px]">b)</span>
                                    <span className="absolute text-xs text-muted-foreground left-[42px] top-[77px]">i)</span>
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[96px]">2)</span>
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[21px] w-[70px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[42px] rounded-[1px] top-[41px] w-[60px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[42px] rounded-[1px] top-[61px] w-[60px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[54px] rounded-[1px] top-[81px] w-[48px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[100px] w-[70px]" />
                                  </button>
                                  {/* Style 4: A. a. b. i. B. */}
                                  <button
                                    onClick={() => {
                                      handleOrderedListStyle("upper-alpha");
                                      setOrderedDropdownOpen(false);
                                    }}
                                    className="w-[118px] h-[128px] rounded-sm border border-border overflow-hidden hover:bg-bg-base-hover transition-colors relative"
                                  >
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[17px]">A.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[37px]">a.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[57px]">b.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[34px] top-[77px]">i.</span>
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[96px]">B.</span>
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[21px] w-[70px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-10 rounded-[1px] top-[41px] w-[62px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-10 rounded-[1px] top-[61px] w-[62px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-12 rounded-[1px] top-[81px] w-[54px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-8 rounded-[1px] top-[100px] w-[70px]" />
                                  </button>
                                  {/* Style 5: I. A. B. 1. II. */}
                                  <button
                                    onClick={() => {
                                      handleOrderedListStyle("upper-roman");
                                      setOrderedDropdownOpen(false);
                                    }}
                                    className="w-[118px] h-[128px] rounded-sm border border-border overflow-hidden hover:bg-bg-base-hover transition-colors relative"
                                  >
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[17px]">I.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[37px]">A.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[21px] top-[57px]">B.</span>
                                    <span className="absolute text-xs text-muted-foreground left-[34px] top-[77px]">1.</span>
                                    <span className="absolute text-xs text-muted-foreground left-4 top-[96px]">II.</span>
                                    <div className="absolute bg-neutral-200 h-[7px] left-[30px] rounded-[1px] top-[21px] w-[72px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[42px] rounded-[1px] top-[41px] w-[60px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[42px] rounded-[1px] top-[61px] w-[60px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[54px] rounded-[1px] top-[81px] w-[48px]" />
                                    <div className="absolute bg-neutral-200 h-[7px] left-[30px] rounded-[1px] top-[100px] w-[72px]" />
                                  </button>
                                </div>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Numbered list <Kbd>⌘⇧7</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep6")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep6") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Alignment */}
                    <div ref={setToolbarItemRef("alignLeft")} className={cn("shrink-0", hiddenItemIds.has("alignLeft") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isAlignLeft ? "bg-black/10" : ""}
                            onClick={handleAlignLeft}
                          >
                            <IconBarsThree2 size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Align left <Kbd>⌘⇧L</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("alignCenter")} className={cn("shrink-0", hiddenItemIds.has("alignCenter") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isAlignCenter ? "bg-black/10" : ""}
                            onClick={handleAlignCenter}
                          >
                            <IconAlignmentCenter size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Align center <Kbd>⌘⇧E</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("alignRight")} className={cn("shrink-0", hiddenItemIds.has("alignRight") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isAlignRight ? "bg-black/10" : ""}
                            onClick={handleAlignRight}
                          >
                            <IconAlignmentRight size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Align right <Kbd>⌘⇧R</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("alignJustify")} className={cn("shrink-0", hiddenItemIds.has("alignJustify") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={isAlignJustify ? "bg-black/10" : ""}
                            onClick={handleAlignJustify}
                          >
                            <IconAlignmentJustify size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Justify <Kbd>⌘⇧J</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep7")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep7") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Indentation */}
                    <div ref={setToolbarItemRef("outdent")} className={cn("shrink-0", hiddenItemIds.has("outdent") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            onClick={() => editor?.chain().focus().liftListItem('listItem').run()}
                          >
                            <IconTextIndentLeft size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Decrease indent <Kbd>⌘[</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div ref={setToolbarItemRef("indent")} className={cn("shrink-0", hiddenItemIds.has("indent") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            onClick={() => editor?.chain().focus().sinkListItem('listItem').run()}
                          >
                            <IconTextIndentRight size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Increase indent <Kbd>⌘]</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep8")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep8") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Link */}
                    <div ref={setToolbarItemRef("link")} className={cn("shrink-0", hiddenItemIds.has("link") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            className={editor?.isActive("link") ? "bg-black/10" : ""}
                            onClick={handleLink}
                          >
                            <IconChainLink3 size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="flex items-center gap-2">
                          Insert link <Kbd>⌘K</Kbd>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div ref={setToolbarItemRef("sep9")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep9") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Style dropdown */}
                    <div ref={setToolbarItemRef("style")} className={cn("shrink-0", hiddenItemIds.has("style") && "hidden")}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="tertiary" className="w-[100px] justify-between gap-0.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                            <span className="flex-1 truncate text-left">{textStyle}</span>
                            <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-[180px]">
                          <DropdownMenuItem onClick={() => handleStyleChange("Normal")}>
                            Normal
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Heading 1")}>
                            <span className="text-lg font-bold">Heading 1</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Heading 2")}>
                            <span className="text-base font-bold">Heading 2</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Title")}>
                            <span className="text-xl font-semibold">Title</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Subtitle")}>
                            <span className="text-base text-muted-foreground">Subtitle</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Emphasis")}>
                            <span className="italic">Emphasis</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStyleChange("Strong")}>
                            <span className="font-bold">Strong</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <span className="text-sm">See more styles</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <span className="text-sm">Create style</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <span className="text-sm">Clear formatting</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div ref={setToolbarItemRef("sep10")} className={cn("flex h-8 items-center justify-center px-1 shrink-0", hiddenItemIds.has("sep10") && "hidden")}>
                      <div className="h-3 w-px bg-black/15" />
                    </div>

                    {/* Paragraph marks toggle */}
                    <div ref={setToolbarItemRef("paragraph")} className={cn("shrink-0", hiddenItemIds.has("paragraph") && "hidden")}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="tertiary" 
                            size="icon"
                            onClick={() => setShowParagraphMarks(!showParagraphMarks)}
                            className={showParagraphMarks ? "bg-black/10" : ""}
                          >
                            <IconParagraph size={16} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                          Show paragraph marks
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Overflow menu - only show when there are hidden items */}
                  {hiddenActionItems.length > 0 && (
                    <DropdownMenu open={overflowMenuOpen} onOpenChange={setOverflowMenuOpen}>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="tertiary" 
                          size="icon"
                          className="shrink-0"
                        >
                          <IconDotGrid1x3Horizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[220px]">
                        <DropdownMenuLabel>More actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {hiddenActionItems.map((item) => (
                          <DropdownMenuItem
                            key={item.id}
                            onClick={() => {
                              item.action?.();
                              setOverflowMenuOpen(false);
                            }}
                            disabled={item.disabled}
                            className="flex items-center gap-2"
                          >
                            {item.icon}
                            <span className="flex-1">{item.label}</span>
                            {item.shortcut && (
                              <Kbd>{item.shortcut}</Kbd>
                            )}
                            {item.isActive && (
                              <IconCheckmark2Small size={14} className="text-muted-foreground" />
                            )}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </>
              )}

              {activeTab === "insert" && (
                <>
                  {/* Break dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="gap-1.5 pl-2 pr-1.5">
                        <IconPageAdd size={16} />
                        <span>Break</span>
                        <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[280px]">
                      <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2">
                        <span className="font-medium">Page break</span>
                        <span className="text-xs text-muted-foreground">End page and start on new page</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2">
                        <span className="font-medium">Section break (Next page)</span>
                        <span className="text-xs text-muted-foreground">Insert section break and start on next page</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2">
                        <span className="font-medium">Section break (Continuous)</span>
                        <span className="text-xs text-muted-foreground">Insert section break and continue on the same page</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-black/15" />
                  </div>

                  {/* Table dropdown with grid selector */}
                  <DropdownMenu onOpenChange={() => setTableGridHover({ rows: 0, cols: 0 })}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="gap-1.5 pl-2 pr-1.5">
                        <IconLayoutWindow size={16} />
                        <span>Table</span>
                        <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="p-2.5">
                      <div className="mb-1.5 text-sm text-muted-foreground text-center">
                        {tableGridHover.rows > 0 && tableGridHover.cols > 0 
                          ? `${tableGridHover.cols} × ${tableGridHover.rows}` 
                          : "Insert table"}
                      </div>
                      <div 
                        className="grid gap-px"
                        style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}
                        onMouseLeave={() => setTableGridHover({ rows: 0, cols: 0 })}
                      >
                        {Array.from({ length: 100 }).map((_, index) => {
                          const row = Math.floor(index / 10) + 1;
                          const col = (index % 10) + 1;
                          const isHighlighted = row <= tableGridHover.rows && col <= tableGridHover.cols;
                          return (
                            <div
                              key={index}
                              className={cn(
                                "w-4 h-4 border rounded-[1px] cursor-pointer transition-colors",
                                isHighlighted 
                                  ? "bg-[#409DA5] border-[#409DA5]" 
                                  : "border-border hover:border-[#409DA5]/50"
                              )}
                              onMouseEnter={() => setTableGridHover({ rows: row, cols: col })}
                              onClick={() => {
                                // Handle table insertion here
                                console.log(`Insert ${col}x${row} table`);
                              }}
                            />
                          );
                        })}
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-black/15" />
                  </div>

                  {/* Image button */}
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        // Handle image insertion here
                        console.log('Selected image:', file.name);
                      }
                      // Reset input so same file can be selected again
                      e.target.value = '';
                    }}
                  />
                  <Button 
                    variant="tertiary" 
                    className="gap-1.5 pl-2 pr-2"
                    onClick={() => imageInputRef.current?.click()}
                  >
                    <IconImageSparkle size={16} />
                    <span>Image</span>
                  </Button>

                  <div className="flex h-8 items-center justify-center px-1">
                    <div className="h-3 w-px bg-black/15" />
                  </div>

                  {/* Link button */}
                  <Button 
                    variant="tertiary" 
                    className="gap-1.5 pl-2 pr-2"
                    onClick={handleLink}
                  >
                    <IconChainLink3 size={16} />
                    <span>Link</span>
                  </Button>
                </>
              )}

              {activeTab === "layout" && (
                <>
                  {/* Margins dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="gap-1.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                        <IconRuler size={16} />
                        <span>Margins</span>
                        <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[200px]">
                      <DropdownMenuRadioGroup value={marginSetting} onValueChange={(value) => setMarginSetting(value as typeof marginSetting)}>
                        <DropdownMenuRadioItem value="normal" className="flex items-center gap-2">
                          <span className="flex-1">Normal</span>
                          <span className="text-xs text-muted-foreground">1&quot; all sides</span>
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="narrow" className="flex items-center gap-2">
                          <span className="flex-1">Narrow</span>
                          <span className="text-xs text-muted-foreground">0.5&quot; all sides</span>
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="moderate" className="flex items-center gap-2">
                          <span className="flex-1">Moderate</span>
                          <span className="text-xs text-muted-foreground">0.75&quot; all sides</span>
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="wide" className="flex items-center gap-2">
                          <span className="flex-1">Wide</span>
                          <span className="text-xs text-muted-foreground">2&quot; left/right</span>
                        </DropdownMenuRadioItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuRadioItem value="custom" className="flex items-center gap-2">
                          <span className="flex-1">Custom</span>
                        </DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Columns dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="tertiary" className="gap-1.5 pl-2 pr-1.5 data-[state=open]:bg-black/10">
                        <IconLayoutColumn size={16} />
                        <span>Columns</span>
                        <IconChevronDownSmall size={12} className="size-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-[160px]">
                      <DropdownMenuRadioGroup 
                        value={columnSetting} 
                        onValueChange={(value) => {
                          if (value === "custom") {
                            setCustomColumnsDialogOpen(true);
                          } else {
                            setColumnSetting(value as typeof columnSetting);
                          }
                        }}
                      >
                        <DropdownMenuRadioItem value="one">One</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="two">Two</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="three">Three</DropdownMenuRadioItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setCustomColumnsDialogOpen(true)}>
                          Custom...
                        </DropdownMenuItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Custom Columns Dialog */}
                  <Dialog open={customColumnsDialogOpen} onOpenChange={setCustomColumnsDialogOpen}>
                    <DialogContent className="sm:max-w-[360px]">
                      <DialogHeader>
                        <DialogTitle>Custom Columns</DialogTitle>
                        <DialogDescription>
                          Configure the number of columns and spacing for your document.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <label htmlFor="column-count" className="text-sm font-medium">
                            Number of columns
                          </label>
                          <Input
                            id="column-count"
                            type="number"
                            min="1"
                            max="12"
                            value={customColumnCount}
                            onChange={(e) => setCustomColumnCount(e.target.value)}
                          />
                        </div>
                        <div className="grid gap-2">
                          <label htmlFor="column-unit" className="text-sm font-medium">
                            Unit of measurement
                          </label>
                          <Select value={customColumnUnit} onValueChange={(value) => setCustomColumnUnit(value as typeof customColumnUnit)}>
                            <SelectTrigger id="column-unit">
                              <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mm">Millimeters (mm)</SelectItem>
                              <SelectItem value="cm">Centimeters (cm)</SelectItem>
                              <SelectItem value="inch">Inches (inch)</SelectItem>
                              <SelectItem value="point">Points (pt)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setCustomColumnsDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          setColumnSetting("custom");
                          setCustomColumnsDialogOpen(false);
                        }}>
                          Apply
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </>
              )}

            </div>
          </div>

          {/* Document area */}
          <div 
            ref={documentAreaRef}
            className={cn("relative flex-1 overflow-auto px-6 py-8", isReviewMode && "pb-24")}
            onMouseMove={handleDocumentAreaMouseMove}
            onMouseLeave={handleDocumentAreaMouseLeave}
          >
            <div 
              className="relative mx-auto bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)] border border-base p-[96px] origin-top transition-transform duration-200 max-w-full"
              style={{ 
                width: '816px',
                minHeight: '1056px',
                transform: `scale(${Number(zoomLevel) / 100})`,
                transformOrigin: 'top center',
              }}
              onClick={(e) => {
                // Check if clicked element or any parent has data-suggestion attribute
                let target = e.target as HTMLElement;
                while (target && target !== e.currentTarget) {
                  const suggestionId = target.getAttribute('data-suggestion');
                  if (suggestionId) {
                    // Find the suggestion index
                    const index = suggestions.findIndex(s => s.id === parseInt(suggestionId));
                    if (index !== -1) {
                      setCurrentSuggestionIndex(index);
                      setIsReviewMode(true);
                    }
                    break;
                  }
                  target = target.parentElement as HTMLElement;
                }
              }}
            >
              <style>
                {`
                  /* Grammarly-style suggestion highlighting */
                  /* Default state: background only */
                  [data-suggestion-type="addition"] {
                    background-color: var(--blue-bg);
                    color: var(--blue-fg);
                    box-decoration-break: clone;
                    -webkit-box-decoration-break: clone;
                    transition: border-color 0.15s ease;
                  }
                  [data-suggestion-type="deletion"] {
                    background-color: var(--danger-bg);
                    text-decoration: line-through;
                    text-decoration-color: var(--danger-fg);
                    color: var(--danger-fg);
                    box-decoration-break: clone;
                    -webkit-box-decoration-break: clone;
                    transition: border-color 0.15s ease;
                  }
                  /* Hover state: add underline */
                  [data-suggestion-type="addition"]:hover {
                    border-bottom: 2px solid var(--blue-fg);
                  }
                  [data-suggestion-type="deletion"]:hover {
                    border-bottom: 2px solid var(--danger-fg);
                  }
                  /* When hovering on deletion, also highlight sibling addition */
                  [data-suggestion-type="deletion"]:hover + [data-suggestion-type="addition"] {
                    border-bottom: 2px solid var(--blue-fg);
                  }
                  /* When hovering on addition, use :has() to highlight preceding deletion (modern browsers) */
                  [data-suggestion-type="deletion"]:has(+ [data-suggestion-type="addition"]:hover) {
                    border-bottom: 2px solid var(--danger-fg);
                  }
                `}
                {isReviewMode && suggestions[currentSuggestionIndex] ? `
                  /* Selected state: background + border */
                  [data-suggestion="${suggestions[currentSuggestionIndex].id}"][data-suggestion-type="addition"],
                  [data-suggestion="${suggestions[currentSuggestionIndex].id}"][data-suggestion-type="addition"]:hover {
                    background-color: var(--blue-bg);
                    border-bottom: 2px solid var(--blue-fg);
                  }
                  [data-suggestion="${suggestions[currentSuggestionIndex].id}"][data-suggestion-type="deletion"],
                  [data-suggestion="${suggestions[currentSuggestionIndex].id}"][data-suggestion-type="deletion"]:hover {
                    background-color: var(--danger-bg);
                    border-bottom: 2px solid var(--danger-fg);
                  }
                ` : ''}
              </style>
              <div 
                className="prose prose-sm max-w-none [&_[data-suggestion]]:cursor-pointer [&_[data-suggestion]]:hover:opacity-80 [&_[data-suggestion]]:transition-all"
                style={{
                  fontFamily: "'Times New Roman', Times, serif",
                  color: '#000',
                }}
                dangerouslySetInnerHTML={{ __html: documentContent }}
              />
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

          {/* Review Bar */}
          <AnimatePresence>
            {isReviewMode && suggestions.length > 0 && (
            <motion.div 
              initial={{ y: 72, scale: 0.92 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 72, scale: 0.92 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center bg-[#1a1917] rounded-lg p-2 shadow-lg w-[600px] z-50">
              {/* Left - Navigation */}
              <div className="flex items-center flex-1 min-w-0">
                <div className="flex items-center gap-1.5 pr-0.5">
                  <Button 
                    variant="ghost" 
                    size="icon-sm"
                    className="text-[#f7f6f4] hover:bg-white/[0.08] active:bg-white/[0.04]"
                    onClick={() => {
                      setNavigationDirection("left");
                      setCurrentSuggestionIndex(prev => Math.max(0, prev - 1));
                    }}
                    disabled={currentSuggestionIndex === 0}
                  >
                    <IconChevronLeftSmall size={16} />
                  </Button>
                  <span className="text-sm text-[#f7f6f4] w-[54px] text-center">
                    {currentSuggestionIndex + 1} of {suggestions.length}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="icon-sm"
                    className="text-[#f7f6f4] hover:bg-white/[0.08] active:bg-white/[0.04]"
                    onClick={() => {
                      setNavigationDirection("right");
                      setCurrentSuggestionIndex(prev => Math.min(suggestions.length - 1, prev + 1));
                    }}
                    disabled={currentSuggestionIndex === suggestions.length - 1}
                  >
                    <IconChevronRightSmall size={16} />
                  </Button>
                </div>
                
                {/* Divider */}
                <div className="flex items-center h-full px-1">
                  <div className="w-px h-5 bg-[#33312c] rounded-[1px]" />
                </div>
                
                {/* Title */}
                <div className="flex-1 pl-2.5 pr-2 min-w-0 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.button
                      key={suggestions[currentSuggestionIndex]?.id}
                      initial={{ opacity: 0, x: navigationDirection === "right" ? 12 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: navigationDirection === "right" ? -12 : 12 }}
                      transition={{ duration: 0.08, ease: "easeOut" }}
                      className="text-sm text-[#f7f6f4] truncate max-w-full text-left px-2 py-1 rounded hover:bg-white/[0.08] transition-colors"
                      onClick={() => {
                        const suggestionId = suggestions[currentSuggestionIndex]?.id;
                        const element = document.querySelector(`[data-suggestion="${suggestionId}"]`);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                    >
                      {suggestions[currentSuggestionIndex]?.description}
                    </motion.button>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right - Actions */}
              <div className="flex items-center pl-2">
                <div className="flex items-center gap-1.5 pr-1.5">
                  {/* Reject Split Button */}
                  <div className="flex h-7 items-center rounded-sm border border-[#33312c] overflow-hidden">
                    <button
                      className="h-full px-2.5 text-xs font-medium text-[#f7f6f4] hover:bg-white/[0.08] active:bg-white/[0.04] transition-colors disabled:opacity-50 relative"
                      disabled={processingAction !== null}
                      onClick={() => {
                        if (processingAction !== null) return;
                        setProcessingAction("reject");
                        setTimeout(() => {
                          const suggestionId = suggestions[currentSuggestionIndex]?.id;
                          if (suggestionId) {
                            rejectSuggestion(suggestionId);
                          }
                          setProcessingAction(null);
                        }, 500);
                      }}
                    >
                      <span className={processingAction === "reject" ? "invisible" : ""}>Reject</span>
                      {processingAction === "reject" && (
                        <svg className="animate-spin size-3 absolute inset-0 m-auto" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      )}
                    </button>
                    <div className="w-px h-full bg-[#33312c]" />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button 
                          className="h-full px-1 text-[#f7f6f4] hover:bg-white/[0.08] active:bg-white/[0.04] transition-colors disabled:opacity-50"
                          disabled={processingAction !== null}
                        >
                          <IconChevronDownSmall size={12} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="min-w-[160px]">
                        <DropdownMenuItem 
                          onClick={() => {
                            if (processingAction !== null) return;
                            setProcessingAction("reject");
                            setTimeout(() => {
                              const suggestionId = suggestions[currentSuggestionIndex]?.id;
                              if (suggestionId) {
                                rejectSuggestion(suggestionId);
                              }
                              setProcessingAction(null);
                            }, 500);
                          }}
                        >
                          Reject this change
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => {
                            if (processingAction !== null) return;
                            setProcessingAction("reject");
                            setTimeout(() => {
                              rejectAllSuggestions();
                              setProcessingAction(null);
                            }, 500);
                          }}
                        >
                          Reject all changes
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Accept Split Button */}
                  <div className="flex h-7 items-center rounded-sm bg-[#f7f6f4] overflow-hidden">
                    <button
                      className="h-full px-2.5 text-xs font-medium text-[#1a1917] hover:bg-[#e8e7e5] active:bg-[#dddcda] transition-colors disabled:opacity-50 relative"
                      disabled={processingAction !== null}
                      onClick={() => {
                        if (processingAction !== null) return;
                        setProcessingAction("accept");
                        setTimeout(() => {
                          const suggestionId = suggestions[currentSuggestionIndex]?.id;
                          if (suggestionId) {
                            acceptSuggestion(suggestionId);
                          }
                          setProcessingAction(null);
                        }, 500);
                      }}
                    >
                      <span className={processingAction === "accept" ? "invisible" : ""}>Accept</span>
                      {processingAction === "accept" && (
                        <svg className="animate-spin size-3 absolute inset-0 m-auto" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      )}
                    </button>
                    <div className="w-px h-full bg-[#e8e7e5]" />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button 
                          className="h-full px-1 text-[#1a1917] hover:bg-[#e8e7e5] active:bg-[#dddcda] transition-colors disabled:opacity-50"
                          disabled={processingAction !== null}
                        >
                          <IconChevronDownSmall size={12} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="min-w-[160px]">
                        <DropdownMenuItem 
                          onClick={() => {
                            if (processingAction !== null) return;
                            setProcessingAction("accept");
                            setTimeout(() => {
                              const suggestionId = suggestions[currentSuggestionIndex]?.id;
                              if (suggestionId) {
                                acceptSuggestion(suggestionId);
                              }
                              setProcessingAction(null);
                            }, 500);
                          }}
                        >
                          Accept this change
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => {
                            if (processingAction !== null) return;
                            setProcessingAction("accept");
                            setTimeout(() => {
                              acceptAllSuggestions();
                              setProcessingAction(null);
                            }, 500);
                          }}
                        >
                          Accept all changes
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon-sm"
                  className="text-[#f7f6f4] hover:bg-white/[0.08] active:bg-white/[0.04]"
                  onClick={() => setIsReviewMode(false)}
                >
                  <IconCrossSmall size={16} />
                </Button>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>
    </div>

    </TooltipProvider>
  );
}
