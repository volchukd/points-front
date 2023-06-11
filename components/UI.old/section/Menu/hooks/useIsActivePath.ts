import { usePathname } from 'next/navigation';

export function useIsActivePath() {
  const pathname = usePathname();

  function isActivePath(path: string): boolean {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  }

  return isActivePath;
}
