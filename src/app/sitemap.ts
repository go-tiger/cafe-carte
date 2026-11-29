import type { MetadataRoute } from 'next';
import { MEMBERS, SITE_ORIGIN } from '@/shared/constants';
import { BASE_PATH } from '@/shared/lib';

export const dynamic = 'force-static';

const PATHS = ['', '/members', '/covers', '/credits', '/privacy', ...MEMBERS.map(m => `/members/${m.id}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map(path => ({ url: `${SITE_ORIGIN}${BASE_PATH}${path}` }));
}
