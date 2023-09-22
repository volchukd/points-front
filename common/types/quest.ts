export interface IQuest {
  id: string;
  stages: IStage[];
}

export interface IStage {
  id: string;
  subQuests: ISubQuest[];
}

export interface ISubQuest {
  id: string;
  tasks: ITask[];
}

export interface ITask {
  id: string;
  infoBlocks: IInfoBlock[];
}

export interface IInfoBlock {
  id: string;
}
