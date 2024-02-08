import { useEffect, useState } from 'react';

import { usePathname } from 'next/navigation';

import { IOnboardingPageWithOrder } from '@/common/types/onBoarding';

interface INavigationInfo {
  currentPageLink: string;
  nextPageLink: string;
}

interface IProps {
  pagesWithOrder: IOnboardingPageWithOrder[];
  slug?: string;
}

export function useNavigateOnboarding({ pagesWithOrder, slug }: IProps) {
  const [navigationInfo, setNavigationInfo] = useState<INavigationInfo>({
    currentPageLink: '',
    nextPageLink: '',
  });

  const pathName = usePathname();

  const currentPage = pagesWithOrder.find((page) => {
    const linkToMatch = slug ? `${page.link}/${slug}` : page.link;
    return pathName.endsWith(linkToMatch);
  });

  useEffect(() => {
    if (currentPage) {
      const nextPage = pagesWithOrder.find(
        (page) => page.order === currentPage.order + 1,
      );

      if (!nextPage?.link) {
        localStorage.onboardingComplit = 'true';
      }

      setNavigationInfo({
        currentPageLink: pathName,
        nextPageLink: nextPage?.link ?? '/main',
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
