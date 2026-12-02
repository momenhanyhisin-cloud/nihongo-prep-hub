import type { ILesson } from './types';
import lessonsA from './textbook-a.json';
import lessonsB from './textbook-b.json';

/** 《新时代大学日语1》第3–12课（来源：课程教材与课件整理） */
export const TEXTBOOK = [...lessonsA, ...lessonsB] as unknown as ILesson[];
