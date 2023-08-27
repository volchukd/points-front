import { useState } from 'react';

import { quest } from '../mockData/Quests';

export function useQuest() {
  if (!localStorage) {
    return {
      questData: [],
      saveCompletedTask: () => {},
    };
  }
  // пройтись по мокам и расставлять true или false из
  // локалсторадж(вытаскивать данные и проходиться по ним)

  // взять данные из локалст
  // сопоставить их с моками
  const [questData] = useState(() => {
    if (!localStorage) {
      return quest;
    }

    const data = localStorage.getItem('completedTasks');
    if (!data) {
      return quest;
    }

    const completedTasks = JSON.parse(data) as string[];
    if (!completedTasks || completedTasks.length === 0) {
      return quest;
    }

    const completedTasksSet = new Set(completedTasks);

    const currentQuest = quest.map((group) => ({
      ...group,
      subquests: group.subquests.map((subquest) => ({
        ...subquest,
        tasks: !subquest.tasks
          ? undefined
          : subquest.tasks.map((task) => ({
              ...task,
              done: completedTasksSet.has(task.id),
            })),
      })),
    }));

    // рассчитываем какие группы квестов выполнены
    for (const group of currentQuest) {
      let count = 0;
      // рассчитываем какие сабквесты выполнены и сколько задач выполнено
      for (const subquest of group.subquests) {
        subquest.progress = subquest.tasks?.reduce(
          (res, task) => (task?.done ? res + 1 : res),
          0,
        );

        // если задач нет, будет считаться как невыполнный
        if (
          subquest.tasks !== undefined &&
          subquest.progress === subquest.tasks?.length
        ) {
          subquest.done = true;
          count += 1;
        } else {
          subquest.done = false;
        }
      }
      group.done = count === group.subquests.length;
    }

    return currentQuest;
  });

  // функция, принимает id и записывает в локалсторадж
  function saveCompletedTask(id: string) {
    const data = localStorage.getItem('completedTasks');
    let completedTasks;
    if (data) {
      // Получаем данные из localStorage
      completedTasks = new Set(JSON.parse(data) as string[]);
    } else {
      completedTasks = new Set();
    }
    // добавляет `id` в сет завершенных подзадач
    completedTasks.add(id);
    // сохраняет обновленный массив в `localStorage`
    localStorage.setItem(
      'completedTasks',
      JSON.stringify(Array.from(completedTasks)),
    );
  }
  return { questData, saveCompletedTask };
}
