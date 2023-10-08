'use client';

import { useState } from 'react';

import { notFound, useRouter } from 'next/navigation';

import { tasks } from '@/common/mockData/quest';
import { Button } from '@/components/UI/atoms/Button';
import { LoadDataButton } from '@/components/UI/atoms/LoadDataButton';
import { MarkdownText } from '@/components/UI/atoms/MarkdownText';
import { Text } from '@/components/UI/atoms/Text';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './task.module.scss';

interface IProps {
  params: {
    taskId: string;
  };
}

export default function TaskPage({ params: { taskId } }: IProps) {
  const router = useRouter();

  const [file, setFile] = useState<File>();

  const task = tasks.find(({ id }) => id === taskId);

  if (!task) {
    notFound();
  }

  const uploadFile = (selectedFiles: File[]) => {
    setFile(selectedFiles[0]);
  };

  const done = () => {
    console.log('done');
  };

  return (
    <div>
      <TopNavBar title={task.title} onBack={() => router.back()} />
      <div className={classes.wrapper}>
        <MarkdownText markdown={task.content} />

        {file !== undefined && (
          <div>
            <Text variant="h3">Фотография</Text>
          </div>
        )}

        {task.type === 'file' && !file ? (
          <LoadDataButton
            label="Добавить фото документа"
            onChange={uploadFile}
          />
        ) : (
          <Button text="Готово" onClick={done} />
        )}
      </div>
    </div>
  );
}
