'use client';

import { useRouter } from 'next/navigation';

import { EmptyPage } from '@/components/UI/organisms/EmptyPage';

export default function Page() {
  const router = useRouter();

  return (
    <EmptyPage
      pageName="Услуги"
      buttonHandleClick={() => {
        router.push('/main');
      }}
    />
  );
}
