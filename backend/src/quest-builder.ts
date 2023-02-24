// import { Quest, Stage, Subquest, Task } from "@prisma/client";

// type ResultType = Quest | Stage | Subquest | Task;
// let tasks: Task[];
// type SubquestType = (Subquest & {tasks: Task[]})[]

// class QuestBuilder<result extends any> {
//     public result: any;
//     public subQuests: SubquestType;
//     public quest: Quest;
//     public Stages: Stage[];
//     public tasks: Task[];

    

//     setQuests(): Omit<QuestBuilder<Quest>, 'setQuests'> {
//         return this.setQuests()
//     }

//     setStages(): Omit<QuestBuilder<Stage>, 'setStages' | 'setQuests'> {
//         return this.setStages()
//     }

//     setSubquests(): Omit<QuestBuilder<Subquest>, 'setSubquests' | 'setStages' | 'setQuests'> {
//         return this.setSubquests()
//     }

//     setTasks(): Omit<QuestBuilder<Task>, 'setTasks' | 'setSubquests' | 'setStages' | 'setQuests'> {
//         return this.setTasks()
//     }

//     getResult<result> (quest: Quest, stages: Stage[], subQuests: Subquest[], tasks: Task[]): result {
//         if (quest){
//             if (!stages && subQuests){
//                 throw new Error('Error')
//             }
//             if (!subQuests && tasks){
//                 throw new Error('Error')
//             }

//             this.result = quest;
//             this.result.stages = stages;
//             for (const subQuest of subQuests){
//                 this.subQuests.tasks = tasks.filter(task => task.subquestId === subQuest.id)
//             }
            
//         }
        
//     }
    

// }

