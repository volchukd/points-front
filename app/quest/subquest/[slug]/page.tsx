import { SubquestPage } from '@/components/UI.old/pages/Quest';

interface IProps {
  params: {
    slug: string;
  };
}

export default function SubQuest({ params }: IProps) {
  return <SubquestPage id={params.slug} />;
}
