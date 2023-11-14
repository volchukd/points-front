'use client';

import { useRouter } from 'next/navigation';

import { useQuestProgress } from '@/common/hooks/useQuestProgress';
import { subquests, quests, tasks } from '@/common/mockData/quest';
import type { ITaskProgress } from '@/common/mockData/quest/types';
import { SubquestState } from '@/components/UI/atoms/SubquestState';
import { Subquest } from '@/components/UI/molecules/Subquest';
import { Task } from '@/components/UI/molecules/Task';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './subquest.module.scss';

export default function SubquestPage({
  params: { subquestId },
}: {
  params: { subquestId: string };
}) {
  const router = useRouter();

  const { progress } = useQuestProgress();

  const data = getSubquestData(subquestId, progress);

  if (!data) {
    return <div>Сабквест не найден</div>;
  }

  return (
    <>
      <TopNavBar title={quests[0].title} onBack={() => router.back()} />

      <div className={classes.subquest}>
        <Subquest
          title={data.title}
          state={
            <SubquestState
              type={data.id === '1' ? 'actual' : 'unavailable'}
              amountOfDoneTasks={data.progress}
              amountOfTasksToDo={data.count}
            />
          }
        />
        {!data.tasks.length
          ? 'Ни одной задачи не найдено'
          : data.tasks.map((task) => (
              <Task
                key={task.id}
                title={task.title}
                status={task.status ?? 'available'}
                onClick={() => router.push(`/main/task/${task.id}`)}
              />
            ))}
      </div>
    </>
  );
}

function getSubquestData(subquestId: string, progress: ITaskProgress[]) {
  const subquest = subquests.find((item) => item.id === subquestId);

  if (!subquest) {
    return undefined;
  }

  const currentTasks = tasks.filter((task) => subquest.tasks.has(task.id));

  let subquestProgress = 0;

  const currentTasksWithStatus = currentTasks.map((task) => {
    const status = progress.find((item) => item.taskId === task.id)?.status;

    if (status === 'finished') {
      subquestProgress += 1;
    }

    return { ...task, status };
  });

  return {
    id: subquest.id,
    title: subquest.title,
    tasks: currentTasksWithStatus,
    progress: subquestProgress,
    count: subquest.tasks.size,
  };
}
