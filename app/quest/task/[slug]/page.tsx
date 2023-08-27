import { TaskPage } from '@/components/UI.old/pages/Quest';

interface IProps {
  params: {
    slug: string;
  };
}

export default function SubQuest({ params }: IProps) {
  return <TaskPage id={params.slug} />;
}
