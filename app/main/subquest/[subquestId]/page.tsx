'use client';

import { useRouter } from 'next/navigation';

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

  const subquest = subquests.find((item) => item.id === subquestId);

  if (!subquest) {
    return <div>Сабквест не найден</div>;
  }

  const data = {
    id: subquest.id,
    title: subquest.title,
    tasks: tasks.filter((task) => subquest.tasks.has(task.id)),
  };

  return (
    <>
      <TopNavBar title={quests[0].title} onBack={() => router.back()} />
      <div className={classes.subquest}>
        <Subquest
          title={data.title}
          state={<SubquestState type="unavailable" />}
        />
        {!data.tasks.length
          ? 'Ни одной задачи не найдено'
          : data.tasks.map((task) => (
              <Task key={task.id} title={task.title} status="available" />
            ))}
      </div>
    </>
  );
}
