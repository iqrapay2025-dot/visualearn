import type { LessonCard } from "./validate";

export const LEVELS = [
  "Primary 1-3",
  "Primary 4-6",
  "JSS 1-3",
  "SSS 1-3",
] as const;

export const SUBJECTS = [
  "English Studies",
  "Mathematics",
  "Basic Science and Technology",
  "Intermediate Science",
  "Civic Education",
  "Social Studies",
  "Christian Religious Studies",
  "Islamic Studies",
  "Arabic Language",
  "Business Studies",
  "Computer/Digital Literacy",
  "Physical and Health Education",
  "Agricultural Science",
  "Other",
] as const;

export type LevelOption = (typeof LEVELS)[number];
export type SubjectOption = (typeof SUBJECTS)[number];

export interface SampleNote {
  id: string;
  label: string;
  subject: SubjectOption;
  level: LevelOption;
  note: string;
}

export const SAMPLE_NOTES: SampleNote[] = [
  {
    id: "road-safety",
    label: "Road safety (Civic Ed)",
    subject: "Civic Education",
    level: "Primary 4-6",
    note: "Road safety. Look left and right before crossing. Use the zebra crossing. Do not play on the road. Wear bright clothes at night.",
  },
  {
    id: "plants",
    label: "Plants (Basic Science)",
    subject: "Basic Science and Technology",
    level: "Primary 4-6",
    note: "Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight.",
  },
  {
    id: "five-pillars",
    label: "Five pillars (Islamic Studies)",
    subject: "Islamic Studies",
    level: "JSS 1-3",
    note: "The five pillars of Islam are Shahadah, Salah, Zakah, Sawm and Hajj.",
  },
];

export const OFFLINE_SAMPLE_CARDS: LessonCard[] = [
  {
    id: "offline-1",
    type: "step",
    emoji: "eye",
    title: "Look before crossing",
    text: "Look left and right before you cross any road.",
    source_quote: "Look left and right before crossing",
    approved: false,
  },
  {
    id: "offline-2",
    type: "do",
    emoji: "road",
    title: "Use zebra crossing",
    text: "Always cross the road at the zebra crossing.",
    source_quote: "Use the zebra crossing",
    approved: false,
  },
  {
    id: "offline-3",
    type: "dont",
    emoji: "ban",
    title: "Never play on road",
    text: "Do not play games on or near the road.",
    source_quote: "Do not play on the road",
    approved: false,
  },
  {
    id: "offline-4",
    type: "do",
    emoji: "shield",
    title: "Wear bright clothes",
    text: "Wear bright clothes at night so drivers see you.",
    source_quote: "Wear bright clothes at night",
    approved: false,
  },
];
