// временные типы, потом их нужно будет подогнать под strapi

export interface ITask {
  id: string;
  title: string;
  type: 'text' | 'file';
  content: string; // тут типо markdown
}

export interface ISubquest {
  id: string;
  title: string;
  tasks: Set<string>; // id'шники
}

export interface ISubquestGroup {
  id: string;
  title: string;
  subquests: Set<string>; // id'шники
}

export interface IQuest {
  id: string;
  title: string;
  subquestGroups: ISubquestGroup[];
}

export type ITaskProgress =
  | {
      taskId: string;
      status: 'finished' | 'inProcess' | 'rejected';
    }
  | {
      taskId: string;
      status: 'inProcessWithSpecificDate';
      specificDate: string;
      specificDateInfo: string;
    };
