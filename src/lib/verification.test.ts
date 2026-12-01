import { expect, it } from 'vitest';
import { verificationTags } from './verification';

it('adds no verification tag until a code is set', () => {
  expect(verificationTags({})).toEqual([]);
  expect(verificationTags({ PUBLIC_BAIDU_SITE_VERIFICATION: '  ' })).toEqual([]);
});

it('adds the tag each engine expects for the codes that are set', () => {
  expect(verificationTags({ PUBLIC_BAIDU_SITE_VERIFICATION: 'codeva-abc', PUBLIC_BING_SITE_VERIFICATION: 'B1' })).toEqual([
    { name: 'baidu-site-verification', content: 'codeva-abc' },
    { name: 'msvalidate.01', content: 'B1' },
  ]);
});
