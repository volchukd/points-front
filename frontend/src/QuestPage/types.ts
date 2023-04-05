export interface Subquest {
  id: string;
  description: string;
  done?: boolean;
}

export interface Quest {
  id: string;
  description: string;
  subquests?: Subquest[];
}

export interface QuestGroup {
  id: string;
  title: string;
  quests: Quest[];
}
