import { CountryPage } from '@/components/UI.old/pages/CountryPage';

interface IProps {
  params: {
    slug: string;
  };
}

export default function Country({ params }: IProps) {
  return <CountryPage slug={params.slug} />;
}
