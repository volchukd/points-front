import { MediaArticle } from '@/components/UI.old/pages/MediaArticle';

interface IProps {
  params: {
    slug: string;
  };
}

export default function Media({ params }: IProps) {
  return <MediaArticle id={params.slug} />;
}
