import { MediaArticle } from '@/components/UI.old/pages/MediaArticle';

interface Props {
  params: {
    slug: string;
  };
}

export default function Media({ params }: Props) {
  return <MediaArticle id={params.slug} />;
}
