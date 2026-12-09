import { PageView } from '../types';
import { LEADERS, PROJECTS, DIVISIONS } from '../data/mockData';

function normalizeSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const DIVISION_ALIASES: Record<string, string> = {
  'property-development': 'real-estate',
  'hotels-resorts': 'hotel-resort',
  'systems': 'it-technology',
  'it': 'it-technology',
  'global-education': 'education',
  'aasceend-limited': 'export-import',
  'asceend-limited': 'export-import',
};

const PROJECT_ALIASES: Record<string, string> = {
<<<<<<< HEAD
  'soa-resort': 'soa-resort',
=======
  'soa-resort': 'chhoya-soa-resort',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  'ag-six-point-town': 'ag-six-point-town',
  'ag-six-point-resort': 'ag-six-point-resort',
};

function resolveLeaderId(rawId?: string): string {
  if (!rawId) return 'ceo';
  const normalized = normalizeSlug(rawId);
  const found = LEADERS.find((l) => normalizeSlug(l.id) === normalized);
  return found ? found.id : 'ceo';
}

function resolveDivisionId(rawId?: string): string {
  if (!rawId) return 'real-estate';
  const normalized = normalizeSlug(rawId);
  const mapped = DIVISION_ALIASES[normalized] || normalized;
  const found = DIVISIONS.find((d) => normalizeSlug(d.id) === mapped);
  return found ? found.id : 'real-estate';
}

function resolveSectorId(rawId?: string): string {
  if (!rawId) return 'real-estate';
  const normalized = normalizeSlug(rawId);
  if (normalized === 'hotels-resorts' || normalized === 'hotel-resort') {
    return 'hotels-resorts';
  }
  return 'real-estate';
}

function resolveProjectId(rawId?: string): string {
  if (!rawId) return 'purbachal-aasceend-town';
  const normalized = normalizeSlug(rawId);
  const mapped = PROJECT_ALIASES[normalized] || normalized;
  const found = PROJECTS.find((p) => normalizeSlug(p.id) === mapped);
  return found ? found.id : 'purbachal-aasceend-town';
}

/**
 * Converts a PageView state object into a clean URL path.
 */
export function viewToPath(view: PageView): string {
  switch (view.type) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'leader':
      return `/leader/${encodeURIComponent(view.leaderId)}`;
    case 'investor':
      return '/investor';
    case 'privacy':
      return '/privacy';
    case 'accreditations':
      return '/accreditations';
    case 'sector':
      return `/sector/${encodeURIComponent(view.sectorId)}`;
    case 'division':
      return `/division/${encodeURIComponent(view.divisionId)}`;
    case 'project':
      return `/project/${encodeURIComponent(view.projectId)}`;
    case 'media':
      return view.tab ? `/media/${encodeURIComponent(view.tab)}` : '/media/news';
    case 'sustainability':
      return view.tab ? `/sustainability/${encodeURIComponent(view.tab)}` : '/sustainability/environment';
    case 'contact':
      return '/contact';
    default:
      return '/';
  }
}

/**
 * Parses a pathname and optional hash into a PageView state object.
 * Supports both paths (/about, /project/xyz)
 * and hash routing fallback (#/about, #/project/xyz).
 * In-page anchor hashes (e.g. #map-section, #section-1) do not override pathname routes.
 */
export function pathToView(pathname: string, hash?: string): PageView {
  let route = '';
  const cleanPathname = (pathname || '').split('?')[0].split('#')[0];
  const isRootPath = !cleanPathname || cleanPathname === '/' || cleanPathname === '/index.html';

  // 1. Support hash routing fallback (#/about, #/project/xyz) without breaking in-page anchors (#map-section, #section-1)
  if (hash && hash.startsWith('#/')) {
    route = hash.slice(2);
  } else if (
    isRootPath &&
    hash &&
    hash.startsWith('#') &&
    hash.length > 1 &&
    !hash.startsWith('#section') &&
    !hash.startsWith('#top') &&
    !hash.startsWith('#map')
  ) {
    route = hash.slice(1);
  } else {
    route = cleanPathname;
  }

  // 2. Clean route from query strings or trailing hashes
  const cleanRoute = route.split('?')[0].split('#')[0];
  const parts = cleanRoute
    .split('/')
    .filter((p) => Boolean(p) && p !== 'index.html')
    .map((p) => {
      try {
        return decodeURIComponent(p);
      } catch {
        return p;
      }
    });

  if (parts.length === 0) {
    return { type: 'home' };
  }

  const root = parts[0].toLowerCase();

  switch (root) {
    case 'home':
      return { type: 'home' };

    case 'about':
    case 'about-us':
      return { type: 'about' };

    case 'leader':
    case 'leaders':
    case 'leadership':
      return { type: 'leader', leaderId: resolveLeaderId(parts[1]) };

    case 'investor':
    case 'investors':
      return { type: 'investor' };

    case 'privacy':
    case 'privacy-policy':
      return { type: 'privacy' };

    case 'accreditations':
    case 'accreditation':
    case 'awards':
      return { type: 'accreditations' };

    case 'sector':
    case 'sectors':
      return { type: 'sector', sectorId: resolveSectorId(parts[1]) };

    case 'division':
    case 'divisions':
    case 'sister-concerns':
    case 'concerns':
      return { type: 'division', divisionId: resolveDivisionId(parts[1]) };

    case 'project':
    case 'projects':
      return { type: 'project', projectId: resolveProjectId(parts.slice(1).join('/')) };

    case 'media': {
      const tabParam = (parts[1] || '').toLowerCase();
      const tab: 'news' | 'photos' | 'videos' =
        tabParam === 'photos' || tabParam === 'photo'
          ? 'photos'
          : tabParam === 'videos' || tabParam === 'video'
            ? 'videos'
            : 'news';
      return { type: 'media', tab };
    }

    case 'news':
      return { type: 'media', tab: 'news' };

    case 'photos':
    case 'photo-gallery':
      return { type: 'media', tab: 'photos' };

    case 'videos':
    case 'video-gallery':
      return { type: 'media', tab: 'videos' };

    case 'sustainability': {
      const tabParam = (parts[1] || '').toLowerCase();
      const tab: 'environment' | 'csr' = tabParam === 'csr' ? 'csr' : 'environment';
      return { type: 'sustainability', tab };
    }

    case 'environment':
      return { type: 'sustainability', tab: 'environment' };

    case 'csr':
      return { type: 'sustainability', tab: 'csr' };

    case 'contact':
    case 'contact-us':
      return { type: 'contact' };

    default:
      return { type: 'home' };
  }
}
