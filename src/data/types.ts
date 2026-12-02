export type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface IQuestion {
  id: string;
  level: Level;
  kind: string;
  source?: string;
  q: string;
  kana: string;
  romaji: string;
  cn: string;
  options: string[];
  optKana?: string[];
  optRomaji?: string[];
  answer: number;
  explain: string;
}

export interface IExample {
  jp: string;
  kana: string;
  romaji: string;
  cn: string;
}

export interface IGrammar {
  id: string;
  level: Level;
  pattern: string;
  connection: string;
  cn: string;
  note?: string;
  examples: IExample[];
}

export interface IListenLine {
  who: string;
  jp: string;
  kana: string;
  romaji: string;
  cn: string;
}

export interface IListenQuestion {
  q: string;
  options: string[];
  optRomaji?: string[];
  answer: number;
  explain: string;
}

export interface IListening {
  id: string;
  level: Level;
  title: string;
  kana: string;
  romaji: string;
  cnTitle: string;
  scene: string;
  lines: IListenLine[];
  questions: IListenQuestion[];
}

export interface ICultureWord {
  jp: string;
  kana: string;
  romaji: string;
  cn: string;
}

export interface ICulture {
  id: string;
  img: string;
  title: string;
  kana: string;
  romaji: string;
  cnTitle: string;
  intro: string;
  sections: { h: string; p: string }[];
  words: ICultureWord[];
}

export interface IResource {
  name: string;
  url?: string;
  desc: string;
  tag: string;
}

export interface IResourceGroup {
  title: string;
  desc: string;
  items: IResource[];
}

export interface ILessonLine {
  who: string;
  jp: string;
  kana: string;
  romaji: string;
  cn: string;
}

export interface ILesson {
  n: number;
  title: string;
  kana: string;
  romaji: string;
  cn: string;
  focus: string;
  usage: string[];
  phrases: IExample[];
  text: { no: number; lines: ILessonLine[] }[];
  words: string[][];
  grammar: { t: string; cn: string; ex: IExample[] }[];
  usageDetail: { t: string; cn: string }[];
}