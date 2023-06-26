import { CountryPage } from '@/components/UI.old/pages/CountryPage';

interface Props {
  params: {
    slug: string;
  };
}

export default function Country({ params }: Props) {
  return <CountryPage slug={params.slug} />;
}
