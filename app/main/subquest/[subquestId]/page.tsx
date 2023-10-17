'use client';

import { useRouter } from 'next/navigation';

import { useQuestProgress } from '@/common/hooks/useQuestProgress';
import { subquests, quests, tasks } from '@/common/mockData/quest';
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

  const subquest = subquests.find((item) => item.id === subquestId);

  if (!subquest) {
    return <div>Сабквест не найден</div>;
  }

  const data = {
    id: subquest.id,
    title: subquest.title,
    tasks: tasks
      .filter((task) => subquest.tasks.has(task.id))
      .map((task) => ({
        ...task,
        status: progress.find((item) => item.taskId === task.id)?.status,
      })),
    progress: progress.reduce(
      (acc, task) =>
        subquest.tasks.has(task.taskId) && task.status === 'finished'
          ? acc + 1
          : acc,
      0,
    ),
    count: subquest.tasks.size,
  };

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
