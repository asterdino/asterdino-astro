/**
 * Icon registry.
 *
 * UI icons come from Lucide (stroke icons). A few bespoke glyphs that Lucide
 * does not ship (filled sparkle, LinkedIn, Slack) are defined as raw SVG paths.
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
import Paperclip from '@lucide/astro/icons/paperclip';
import Pause from '@lucide/astro/icons/pause';
import PenTool from '@lucide/astro/icons/pen-tool';
import Phone from '@lucide/astro/icons/phone';
import PhoneCall from '@lucide/astro/icons/phone-call';
import Quote from '@lucide/astro/icons/quote';
import Play from '@lucide/astro/icons/play';
import Plus from '@lucide/astro/icons/plus';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import ShoppingBag from '@lucide/astro/icons/shopping-bag';
import AppWindow from '@lucide/astro/icons/app-window';
import BookOpen from '@lucide/astro/icons/book-open';
import Bot from '@lucide/astro/icons/bot';
import BrainCircuit from '@lucide/astro/icons/brain-circuit';
import CalendarCheck from '@lucide/astro/icons/calendar-check';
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
import Smartphone from '@lucide/astro/icons/smartphone';
import Funnel from '@lucide/astro/icons/funnel';
import Send from '@lucide/astro/icons/send';
import Server from '@lucide/astro/icons/server';
import Sparkles from '@lucide/astro/icons/sparkles';
import Target from '@lucide/astro/icons/target';
import Workflow from '@lucide/astro/icons/workflow';
import Wrench from '@lucide/astro/icons/wrench';
import Zap from '@lucide/astro/icons/zap';
import X from '@lucide/astro/icons/x';
import User from '@lucide/astro/icons/user';
import TextAlignStart from '@lucide/astro/icons/text-align-start';
import SquareCheck from '@lucide/astro/icons/square-check';
import Ellipsis from '@lucide/astro/icons/ellipsis';
import ImageIcon from '@lucide/astro/icons/image';
import Sun from '@lucide/astro/icons/sun';
import Moon from '@lucide/astro/icons/moon';
import Eye from '@lucide/astro/icons/eye';
import Clock from '@lucide/astro/icons/clock';
import LinkIcon from '@lucide/astro/icons/link';
import LayoutGrid from '@lucide/astro/icons/layout-grid';
import List from '@lucide/astro/icons/list';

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
  paperclip: Paperclip,
  pause: Pause,
  pen: PenTool,
  phone: Phone,
  'phone-call': PhoneCall,
  play: Play,
  quote: Quote,
  plus: Plus,
  shield: ShieldCheck,
  'app-window': AppWindow,
  book: BookOpen,
  bot: Bot,
  brain: BrainCircuit,
  calendar: CalendarCheck,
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
  smartphone: Smartphone,
  funnel: Funnel,
  send: Send,
  server: Server,
  sparkles: Sparkles,
  target: Target,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
  user: User,
  /* Task-card details: description, checklist, the list menu */
  'text-lines': TextAlignStart,
  checklist: SquareCheck,
  ellipsis: Ellipsis,
  image: ImageIcon,
  sun: Sun,
  moon: Moon,
  /* Journal: views, reading time, copy link */
  eye: Eye,
  clock: Clock,
  link: LinkIcon,
  /* Case studies: the grid / list view switch */
  grid: LayoutGrid,
  list: List,
} as const;

export interface CustomIcon {
  viewBox: string;
  paths: string[];
  /** For marks whose holes are cut by path direction */
  fillRule?: 'evenodd';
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
  /** Filled five-point star, for ratings. */
  star: {
    viewBox: '0 0 24 24',
    paths: ['M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5-4.8-4.55 6.55-.85L12 2.6Z'],
  },
  /* AI assistants (footer "Ask AI"): the official marks, verbatim from Simple
     Icons (CC0; ChatGPT = OpenAI, Claude, Perplexity, Google Gemini) and Lobe
     Icons (MIT; Grok) */
  chatgpt: {
    viewBox: '0 0 24 24',
    paths: [
      'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
    ],
  },
  claude: {
    viewBox: '0 0 24 24',
    paths: [
      'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
    ],
  },
  perplexity: {
    viewBox: '0 0 24 24',
    paths: [
      'M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z',
    ],
  },
  gemini: {
    viewBox: '0 0 24 24',
    paths: [
      'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81',
    ],
  },
  grok: {
    viewBox: '0 0 24 24',
    paths: [
      'M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815',
    ],
    fillRule: 'evenodd',
  },
  /** The video-call camera: a body with two rounded corners and a lens
   *  that widens to the right. The box is the round badge it sits in, so
   *  drawn at the badge's full size it keeps the camera's proportions */
  'video-solid': {
    viewBox: '8 8 112 112',
    paths: [
      'M27 48.5Q27 46.5 29 46.5L61.5 46.5Q75 46.5 75 60L75 79.5Q75 81.5 73 81.5L40.5 81.5Q27 81.5 27 68Z',
      'M80 56.5L97.5 47.5Q100 46 100 49L100 79Q100 82 97.5 80.5L80 71.5Z',
    ],
  },
  /** The Slack mark, in one colour (Simple Icons no longer carries it) */
  slack: {
    viewBox: '73.6 73.6 122.8 122.8',
    paths: [
      'M99.4 151.2c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9 5.8-12.9 12.9-12.9h12.9v12.9Z',
      'M105.9 151.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9v-32.3Z',
      'M118.8 99.4c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9 12.9 5.8 12.9 12.9v12.9h-12.9Z',
      'M118.8 105.9c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H86.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3Z',
      'M170.6 118.8c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9h-12.9v-12.9Z',
      'M164.1 118.8c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V86.5c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3Z',
      'M151.2 170.6c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9v-12.9h12.9Z',
      'M151.2 164.1c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9h-32.3Z',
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
