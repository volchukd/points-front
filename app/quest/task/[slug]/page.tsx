import { TaskPage } from '@/components/UI.old/pages/Quest';

interface Props {
  params: {
    slug: string;
  };
}

export default function SubQuest({ params }: Props) {
  return <TaskPage id={params.slug} />;
}
