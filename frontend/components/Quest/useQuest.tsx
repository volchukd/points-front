import React, { useState } from 'react';

import { questGroups } from '../mockData/Quests';

export function useQuest() {
  // пройтись по мокам и расставлять true или false из
  // локалсторадж(вытаскивать данные и проходиться по ним)

  // взять данные из локалст
  // сопоставить их с моками
  const [questData, setQuestData] = useState(() => {
    const data = typeof localStorage !== 'undefined' ? localStorage.getItem('completedSubquest') : null;
    if (!data) {
      return questGroups;
    }
    const completedSubquest = JSON.parse(data) as string[];
    const completedSubquestSet = new Set(completedSubquest);
    if (!completedSubquest || completedSubquest.length === 0) {
      return questGroups;
    }

    const currentSubquest = questGroups.map((group) => ({
      ...group,
      quests: group.quests.map((quest) => ({
        ...quest,
        subquests: !quest.subquests ? undefined : quest.subquests.map((subquest) => ({
          ...subquest,
          done: completedSubquestSet.has(subquest.id),
        })),
      })),
    }));

    for (const group of currentSubquest) {
      let count = 0;
      for (const quest of group.quests) {
        if (quest.subquests?.every((item) => item.done)) {
          quest.done = true;
          count += 1;
        } else {
          quest.done = false;
        }
      }
      group.done = count === group.quests.length;
    }

    return currentSubquest;
  });

  // функция, принимает id и записывает в локалсторадж
  function saveSubquestStatus(id: string) {
    const data = localStorage.getItem('completedSubquest');
    let completedSubquest;
    if (data) {
      // Получаем данные из localStorage
      completedSubquest = new Set(JSON.parse(data) as string[]);
    } else {
      completedSubquest = new Set();
    }
    // добавляет `id` в сет завершенных подзадач
    completedSubquest.add(id);
    // сохраняет обновленный массив в `localStorage`
    localStorage.setItem('completedSubquest', JSON.stringify(Array.from(completedSubquest)));
  }
  return { questData, saveSubquestStatus };
}
