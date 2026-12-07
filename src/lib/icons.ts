/**
 * Icon registry.
 *
 * UI icons come from Lucide (stroke icons). A few bespoke glyphs that Lucide
 * does not ship (filled sparkle, LinkedIn) are defined as raw SVG paths.
 * Always render icons through `<Icon name="…" />` so sizing and a11y stay
 * consistent.
 */
import ArrowLeft from '@lucide/astro/icons/arrow-left';
import ArrowRight from '@lucide/astro/icons/arrow-right';
import ArrowUp from '@lucide/astro/icons/arrow-up';
import ArrowUpRight from '@lucide/astro/icons/arrow-up-right';
import Check from '@lucide/astro/icons/check';
import ChevronDown from '@lucide/astro/icons/chevron-down';
import CodeXml from '@lucide/astro/icons/code-xml';
import Gauge from '@lucide/astro/icons/gauge';
import LayoutTemplate from '@lucide/astro/icons/layout-template';
import Mail from '@lucide/astro/icons/mail';
import Menu from '@lucide/astro/icons/menu';
import MonitorSmartphone from '@lucide/astro/icons/monitor-smartphone';
import PenTool from '@lucide/astro/icons/pen-tool';
import Phone from '@lucide/astro/icons/phone';
import PhoneCall from '@lucide/astro/icons/phone-call';
import Plus from '@lucide/astro/icons/plus';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import ShoppingBag from '@lucide/astro/icons/shopping-bag';
import AppWindow from '@lucide/astro/icons/app-window';
import BookOpen from '@lucide/astro/icons/book-open';
import Bot from '@lucide/astro/icons/bot';
import ChartColumn from '@lucide/astro/icons/chart-column';
import ChartLine from '@lucide/astro/icons/chart-line';
import Cloud from '@lucide/astro/icons/cloud';
import Database from '@lucide/astro/icons/database';
import FileText from '@lucide/astro/icons/file-text';
import Clapperboard from '@lucide/astro/icons/clapperboard';
import Layers from '@lucide/astro/icons/layers';
import Megaphone from '@lucide/astro/icons/megaphone';
import MessagesSquare from '@lucide/astro/icons/messages-square';
import Plug from '@lucide/astro/icons/plug';
import MousePointerClick from '@lucide/astro/icons/mouse-pointer-click';
import RefreshCw from '@lucide/astro/icons/refresh-cw';
import Rocket from '@lucide/astro/icons/rocket';
import Search from '@lucide/astro/icons/search';
import Server from '@lucide/astro/icons/server';
import Sparkles from '@lucide/astro/icons/sparkles';
import Target from '@lucide/astro/icons/target';
import Workflow from '@lucide/astro/icons/workflow';
import Wrench from '@lucide/astro/icons/wrench';
import Zap from '@lucide/astro/icons/zap';
import X from '@lucide/astro/icons/x';

export const strokeIcons = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  bag: ShoppingBag,
  check: Check,
  'chevron-down': ChevronDown,
  close: X,
  code: CodeXml,
  devices: MonitorSmartphone,
  gauge: Gauge,
  layout: LayoutTemplate,
  mail: Mail,
  menu: Menu,
  pen: PenTool,
  phone: Phone,
  'phone-call': PhoneCall,
  plus: Plus,
  shield: ShieldCheck,
  'app-window': AppWindow,
  book: BookOpen,
  bot: Bot,
  'chart-bar': ChartColumn,
  'chart-line': ChartLine,
  cloud: Cloud,
  database: Database,
  'file-text': FileText,
  film: Clapperboard,
  layers: Layers,
  megaphone: Megaphone,
  messages: MessagesSquare,
  plug: Plug,
  pointer: MousePointerClick,
  refresh: RefreshCw,
  rocket: Rocket,
  search: Search,
  server: Server,
  sparkles: Sparkles,
  target: Target,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
} as const;

export interface CustomIcon {
  viewBox: string;
  paths: string[];
}

export const customIcons = {
  /** Filled four-point sparkle with a small companion star. */
  sparkle: {
    viewBox: '0 0 24 24',
    paths: [
      'M10 3.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5Z',
      'M18 14c.2 2 1.3 3.1 3.3 3.3-2 .2-3.1 1.3-3.3 3.3-.2-2-1.3-3.1-3.3-3.3 2-.2 3.1-1.3 3.3-3.3Z',
    ],
  },
  linkedin: {
    viewBox: '0 0 24 24',
    paths: [
      'M5.4 3.3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.6 9h3.6v11.6H3.6V9Zm5.9 0h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.4h-3.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.8H9.5V9Z',
    ],
  },
} as const satisfies Record<string, CustomIcon>;

export type StrokeIconName = keyof typeof strokeIcons;
export type CustomIconName = keyof typeof customIcons;
export type IconName = StrokeIconName | CustomIconName;

export const isCustomIcon = (name: IconName): name is CustomIconName => name in customIcons;
