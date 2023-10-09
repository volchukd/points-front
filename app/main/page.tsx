'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/UI/atoms/Button';

export default function Page() {
  const router = useRouter();

  return (
    <div>
      <Button
        text="Пройти онбординг"
        onClick={() => router.push('/onboarding')}
      />
    </div>
  );
}
