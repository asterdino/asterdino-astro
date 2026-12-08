/**
 * Layouts for the hero's "signal flow" graph (see components/art/SignalGraph).
 *
 * The story is the same in every layout: work comes in, becomes a Brand,
 * ships as a Website and keeps running as Automation, which fans out into two
 * outcomes. Coordinates are board pixels. Chip centres double as wire
 * endpoints (wires tuck under the chips); wires are orthogonal polylines.
 */
import type { IconName } from '../lib/icons';
import type { Point } from '../lib/wires';

export type { Point };

export interface SignalWire {
  /** Relay order: a wire's pulse starts when the pulse of stage − 1 arrives. */
  stage: number;
  points: Point[];
}

export interface SignalChip {
  label: string;
  icon: IconName;
  at: Point;
  /** Stage at which the pulse reaches this chip. */
  stage: number;
  kind: 'node' | 'outcome';
  /** `center` (default): the chip is centred on `at`. `start`: `at` is the
   *  centre of the chip's icon, so chips with the same x share a left edge. */
  align?: 'center' | 'start';
}

export interface SignalLayout {
  width: number;
  height: number;
  /** Corner radius of the wires, in board pixels. */
  radius: number;
  /** Visible pulse length, in board pixels; the same on every wire. */
  pulse: number;
  wires: SignalWire[];
  chips: SignalChip[];
  junctions: Point[];
}

type ChipKey = 'brand' | 'website' | 'automation' | 'lead' | 'crm';

const chipsAt = (
  at: Record<ChipKey, Point>,
  align: Partial<Record<ChipKey, SignalChip['align']>> = {},
): SignalChip[] => [
  { label: 'Brand', icon: 'pen', at: at.brand, stage: 1, kind: 'node', align: align.brand },
  { label: 'Website', icon: 'layout', at: at.website, stage: 2, kind: 'node', align: align.website },
  {
    label: 'Automation',
    icon: 'workflow',
    at: at.automation,
    stage: 3,
    kind: 'node',
    align: align.automation,
  },
  { label: 'New lead', icon: 'check', at: at.lead, stage: 4, kind: 'outcome' },
  { label: 'CRM synced', icon: 'check', at: at.crm, stage: 4, kind: 'outcome' },
];

/* Desktop board: 1280 × 768 on a 32px grid. The first wire drops in from the
   top edge of the hero; the board is pinned in SignalFlow. */
const board = {
  source: [384, 0],
  brand: [544, 224],
  website: [832, 288],
  automation: [640, 544],
  lead: [880, 480],
  crm: [880, 608],
} as const satisfies Record<string, Point>;

export const signalBoard: SignalLayout = {
  width: 1280,
  height: 768,
  radius: 16,
  pulse: 56,
  wires: [
    { stage: 0, points: [board.source, [384, 224], board.brand] },
    { stage: 1, points: [board.brand, [832, 224], board.website] },
    { stage: 2, points: [board.website, [832, 416], [640, 416], board.automation] },
    { stage: 3, points: [board.automation, [768, 544], [768, 480], board.lead] },
    { stage: 3, points: [board.automation, [768, 544], [768, 608], board.crm] },
  ],
  chips: chipsAt(board),
  junctions: [[768, 544]],
};

/* Mobile: a 300 × 140 snake under the hero copy. Row one runs right to left:
   the first wire enters from beyond the page's right edge (the hero clips it)
   into Brand, then on to Website. Website drops to Automation, which shares
   its left edge, and row two runs back out to the outcomes on the right. */
const compact = {
  source: [760, 20],
  brand: [240, 20],
  website: [16, 20],
  automation: [16, 104],
  lead: [240, 80],
  crm: [240, 128],
} as const satisfies Record<string, Point>;

export const signalCompact: SignalLayout = {
  width: 300,
  height: 140,
  radius: 10,
  pulse: 32,
  wires: [
    { stage: 0, points: [compact.source, compact.brand] },
    { stage: 1, points: [compact.brand, compact.website] },
    { stage: 2, points: [compact.website, compact.automation] },
    { stage: 3, points: [compact.automation, [160, 104], [160, 80], compact.lead] },
    { stage: 3, points: [compact.automation, [160, 104], [160, 128], compact.crm] },
  ],
  chips: chipsAt(compact, { website: 'start', automation: 'start' }),
  junctions: [[160, 104]],
};
