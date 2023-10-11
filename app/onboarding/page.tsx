'use client';

import { redirect } from 'next/navigation';

import { pagesWithOrder } from '@/app/onboarding/config';
import { useNavigateOnboarding } from '@/common/hooks/useNavigateOnboarding';

export default function Page() {
  const { nextPageLink, currentPageLink } = useNavigateOnboarding({
    pagesWithOrder,
  });

  console.log(currentPageLink, nextPageLink);

  return redirect(nextPageLink);
}
