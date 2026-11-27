import { usePathname } from 'next/navigation';

/**
 * `usePathname` without the trailing slash that `trailingSlash: true` adds
 * (`/docs/components/` → `/docs/components`), so pathnames compare equal to
 * the slugs and hrefs used across the docs. The root stays `/`.
 */
const useDocsPathname = () => {
  const pathname = usePathname();

  return pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;
};

export default useDocsPathname;
