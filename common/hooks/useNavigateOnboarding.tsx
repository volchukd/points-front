import { useEffect, useState } from 'react';

import { usePathname } from 'next/navigation';

import { IOnboardingPage } from '@/common/types/onBoarding';

interface INavigationInfo {
  currentPageLink: string;
  nextPageLink: string;
}

interface IProps {
  pagesWithOrder: IOnboardingPage[];
}

export function useNavigateOnboarding({ pagesWithOrder }: IProps) {
  const [navigationInfo, setNavigationInfo] = useState<INavigationInfo>({
    currentPageLink: '',
    nextPageLink: '',
  });

  const pathName = usePathname();

  const currentPage = pagesWithOrder.find((page) =>
    pathName.includes(page.link),
  );

  useEffect(() => {
    if (currentPage) {
      const nextPage = pagesWithOrder.find(
        (page) => page.order === currentPage.order + 1,
      );

      setNavigationInfo({
        currentPageLink: currentPage.link,
        nextPageLink: nextPage?.link ?? '/',
      });
    } else {
      setNavigationInfo({
        currentPageLink: pathName,
        nextPageLink: pathName,
      });
    }
  }, [pathName, currentPage, pagesWithOrder]);

  return {
    ...navigationInfo,
  };
}
