'use client';

import { useMediaQuery } from '@mantine/hooks';
import { notFound, useRouter } from 'next/navigation';

import { useFile } from '@/common/hooks/useFile';
import { useQuestProgress } from '@/common/hooks/useQuestProgress';
import { tasks, subquests } from '@/common/mockData/quest';
import { ITaskProgress } from '@/common/mockData/quest/types';
import { Breadcrumbs } from '@/components/UI/atoms/Breadcrumbs';
import { Button } from '@/components/UI/atoms/Button';
import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { LoadDataButton } from '@/components/UI/atoms/LoadDataButton';
import { MarkdownText } from '@/components/UI/atoms/MarkdownText';
import { Text } from '@/components/UI/atoms/Text';
import { UploadedImageInput } from '@/components/UI/atoms/UploadedImageInput';
import { NotificationCard } from '@/components/UI/molecules/NotificationCard';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './task.module.scss';

interface IProps {
  params: {
    taskId: string;
  };
}

export default function TaskPage({ params: { taskId } }: IProps) {
  const router = useRouter();

  const { progress, addProgressItem } = useQuestProgress();

  const { file, upload } = useFile();

  const { task, taskProgress, subquest } = getData(taskId, progress);

  const isDesktop = useMediaQuery('(min-width: 768px)');

  const done = () => {
    if (!subquest) {
      return;
    }

    if (file) {
      addProgressItem({
        taskId: task.id,
        status: 'inProcess',
      });
    } else {
      addProgressItem({
        taskId: task.id,
        status: 'finished',
      });
    }

    if (isDesktop) {
      router.push('/main/quest/');
    } else {
      router.push(`/main/subquest/${subquest.id}`);
    }
  };

  return (
    <div>
      <div className={classes.topNavBar}>
        <TopNavBar title={task.title} onBack={() => router.back()} />
      </div>
      <div className={classes.breadcrumbs}>
        <button onClick={() => router.back()}>
          <Icon32Px name="arrowBack" />
        </button>
        <Breadcrumbs
          breadcrumbs={[
            {
              text: 'Квест: Переезд',
              onClick: () => router.push('/main/quest/'),
            },
            {
              text: task.title,
            },
          ]}
        />
      </div>
      <div className={classes.wrapper}>
        {taskProgress?.status === 'inProcess' && (
          <NotificationCard
            status="inProcess"
            title="Документ находится на проверке"
            description="Необходимо дождаться завершения процесса обработки"
          />
        )}

        <MarkdownText markdown={task.content} />

        {file !== undefined && (
          <div>
            <Text variant="h3">Фотография</Text>

            <UploadedImageInput imageFile={file} onChange={upload} />
          </div>
        )}

        {checkDone(
          taskProgress,
          task.type === 'file' &&
            !file &&
            taskProgress?.status !== 'inProcess' ? (
            <LoadDataButton
              label="Добавить фото документа"
              onChange={upload}
              className={classes.button}
            />
          ) : (
            <Button text="Готово" onClick={done} className={classes.button} />
          ),
        )}
      </div>
    </div>
  );
}

function getData(taskId: string, progress: ITaskProgress[]) {
  const task = tasks.find(({ id }) => id === taskId);

  if (!task) {
    notFound();
  }

  const taskProgress = progress.find((item) => item.taskId === taskId);

  const subquest = subquests.find((item) => item.tasks.has(task.id));

  return { task, taskProgress, subquest };
}

function checkDone(progress: ITaskProgress | undefined, node: React.ReactNode) {
  if (progress?.status === 'finished') {
    return null;
  }

  return node;
}
