export interface Subquest {
  id: string;
  description: string;
  done?: boolean;
}

export interface Quest {
  id: string;
  description: string;
  subquests?: Subquest[];
  done?: boolean;
}

export interface QuestGroup {
  id: string;
  title: string;
  quests: Quest[];
  done?: boolean;
}
