'use client';

import { useSearchParams } from 'next/navigation';

import { Country } from '@/components/UI/organisms/Country';

export default function Page() {
  const searchParams = useSearchParams();

  const countryId = searchParams.get('id') ?? '';

  return <Country id={countryId} />;
}
