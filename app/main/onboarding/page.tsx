'use client';

import { redirect } from 'next/navigation';

import { onBoardingPagesWithOrder } from '@/app/main/onboarding/config';

export default function Page() {
  const firstPage = onBoardingPagesWithOrder.find((page) => page.order === 1);

  return redirect(firstPage?.link ?? '/');
}
