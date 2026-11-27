import { Divider, FlexBox } from '@montage-ui/core';
import { sentenceCase } from 'change-case';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';

import { useMDXContext } from '../../contexts';
import RouteTab from '../route-tab';
import DocsThumbnail from '../thumbnail';
import DocsTitle from '../title';

import type { SlugParams } from '../lnb/types';

const DocsSummary = () => {
  const { allFrontmatter } = useMDXContext();
  const params = useParams<SlugParams>();

  const tabs = useMemo(() => {
    if (!/(web|design)$/.test(params.slug?.toString() ?? '')) {
      return [];
    }

    const pages = allFrontmatter.filter((v) =>
      v.slug
        .toString()
        .includes(params.slug?.toString().replace(/(web|design)$/, '') ?? ''),
    );

    return pages
      .map((page) => {
        return {
          title: sentenceCase(page.slug.at(page.slug.length - 1)!),
          value: `/docs/${page.slug.join('/')}`,
        };
      })
      .sort((a, b) => {
        const sortedObj: { [key: string]: number } = {
          design: 1,
          web: 0,
        };

        return (
          (sortedObj[b.title.toLowerCase()] ?? 0) -
          (sortedObj[a.title.toLowerCase()] ?? 0)
        );
      });
  }, [allFrontmatter, params.slug]);

  return (
    <>
      <FlexBox flexDirection="column">
        <DocsTitle />
      </FlexBox>

      <DocsThumbnail />

      {/* 탭이 하나뿐이면(예: design 없이 web만 있는 컴포넌트) 탭 바 대신 구분선 */}
      {tabs.length > 1 ? (
        <RouteTab tabs={tabs} />
      ) : (
        <Divider
          sx={{ margin: '64px 0px 64px' }}
          color="semantic.line.neutral.secondary"
        />
      )}
    </>
  );
};

export default DocsSummary;
