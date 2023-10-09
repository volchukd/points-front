import { useState, useEffect } from 'react';

import type { ITaskProgress } from '../mockData/quest/types';

export function useQuestProgress() {
  const [progress, setProgress] = useState<ITaskProgress[]>([]);

  useEffect(() => {
    const json = localStorage.getItem('questProgress');

    if (json) {
      setProgress(JSON.parse(json) as ITaskProgress[]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('questProgress', JSON.stringify(progress));
  }, [progress]);

  function addProgressItem(newItem: ITaskProgress) {
    const index = progress.findIndex((item) => item.taskId === newItem.taskId);

    if (index === -1) {
      setProgress((prevProgress) => [...prevProgress, newItem]);
    } else {
      const newProgressArray = [...progress];

      newProgressArray[index] = newItem;

      setProgress(newProgressArray);
    }
  }

  return { progress, addProgressItem };
}
