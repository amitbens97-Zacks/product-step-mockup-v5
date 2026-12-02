// Mock data for the "Product Profiling" step mockup.
// Everything here stands in for data that, in production, comes from
// BusinessPlan (earlier steps) or from AI calls. What depends on the kind of
// business comes from the business pack (business.js).
import { BIZ } from './business.js';

// Where this step sits in the journey (8 chapters, 21 steps), and what it is worth.
export const STEP = {
  name: 'בניית סל מוצרים',
  chapter: 'שביל הכסף',
  chapterNo: 2,
  stepNo: 4,
  totalSteps: 21,
  minutes: 20,
  save: 800, // what a business consultant would charge for this output
  savedBefore: 1200, // steps 1-3: 400 + 500 + 300
  badge: 'בונה הסל',
  next: { name: 'צייד הלקוחות', minutes: 20 },
  chapterSteps: ['בניית סל מוצרים', 'צייד הלקוחות'],
};

// The business partner: one character, the shark (assets/shark, see SharkAvatar).
export const PARTNER = { name: 'הכריש', role: 'השותף העסקי' };

export const BUSINESS = BIZ.business;

// The four product categories, in customer-journey order (entry first).
export const CATEGORY_ORDER = ['entry', 'bridge', 'premium', 'recurring'];

export const CATEGORIES = {
  entry: {
    id: 'entry',
    label: 'מוצר חדירה',
    icon: 'door-open',
    description: 'מחיר סמלי או חינם. מוריד את חסם הכניסה ובונה אמון.',
    tier: 'from-blue-100 to-blue-200 text-slate-800',
    solid: 'bg-blue-100 text-blue-800',
    dot: 'bg-blue-300',
    marketRange: BIZ.market.entry,
  },
  bridge: {
    id: 'bridge',
    label: 'מוצר מעבר',
    icon: 'trending-up',
    description: 'מחיר נגיש. נותן ללקוח ניצחון מהיר ומכין את הקרקע לשירות המלא.',
    tier: 'from-blue-400 to-blue-500 text-white',
    solid: 'bg-blue-200 text-blue-900',
    dot: 'bg-blue-500',
    marketRange: BIZ.market.bridge,
  },
  premium: {
    id: 'premium',
    label: 'מוצר פרימיום',
    icon: 'crown',
    description: 'שירות הליבה. כאן נמצא עיקר הרווח.',
    tier: 'from-blue-600 to-blue-700 text-white',
    solid: 'bg-blue-600 text-white',
    dot: 'bg-blue-700',
    marketRange: BIZ.market.premium,
  },
  recurring: {
    id: 'recurring',
    label: 'מוצר מתמשך',
    icon: 'repeat',
    description: 'הכנסה חוזרת: מנוי, ריטיינר או אספקה קבועה.',
    tier: 'from-blue-800 to-slate-900 text-white',
    solid: 'bg-slate-800 text-white',
    dot: 'bg-slate-800',
    marketRange: BIZ.market.recurring,
  },
};

// Screen 1: raw materials pulled from earlier steps (value, tip and wording from the pack).
export const RAW_FIELDS = [
  { key: 'domain', label: 'תחום העסק', icon: 'briefcase', source: 'אפיון העסק' },
  { key: 'problem', label: 'הבעיה שהעסק פותר', icon: 'target', source: 'אפיון העסק' },
  { key: 'xFactor', label: 'היתרון הבלתי הוגן', icon: 'sparkles', source: 'אפיון יזם', highlight: true },
  { key: 'delivery', label: 'מודל האספקה', icon: 'package', source: 'אפיון העסק' },
].map((f) => ({ ...f, ...BIZ.raw[f.key] }));

// Screen 2: AI suggestions per category (what the proactive generator returns).
export const SUGGESTIONS = BIZ.suggestions;

export const DEFAULT_HOURLY_RATE = BIZ.hourlyRate;

// Demo scenarios (developer panel) to show how the funnel adapts.
const P = BIZ.samples;

export const SCENARIOS = [
  { id: 'full', label: 'משפך מלא (4 קטגוריות)', items: ['e1', 'e2', 'b1', 'p1', 'p2', 'r1'] },
  { id: 'skip-bridge', label: 'חדירה ← פרימיום ← מתמשך (בלי מעבר)', items: ['e1', 'p1', 'r1'] },
  { id: 'from-bridge', label: 'מתחיל ממוצר מעבר (בלי חדירה)', items: ['b1', 'p1', 'r1'] },
  { id: 'entry-premium', label: 'חדירה ← פרימיום בלבד', items: ['e1', 'p1'] },
  { id: 'premium-only', label: 'מוצר פרימיום בלבד', items: ['p1'] },
];

let seq = 0;
export const newId = () => `p${Date.now().toString(36)}${(seq++).toString(36)}`;

export function scenarioProducts(scenarioId) {
  const s = SCENARIOS.find((x) => x.id === scenarioId);
  return s.items.filter((k) => P[k]).map((k) => ({
    id: newId(),
    source: 'ai',
    cost: null,
    hours: null,
    materials: null,
    hourlyRate: DEFAULT_HOURLY_RATE,
    ...P[k],
  }));
}
