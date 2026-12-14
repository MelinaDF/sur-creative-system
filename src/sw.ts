import { clientsClaim } from 'workbox-core';
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  matchPrecache,
  precacheAndRoute,
  type PrecacheEntry,
} from 'workbox-precaching';
import { createPartialResponse } from 'workbox-range-requests';
import { NavigationRoute, registerRoute } from 'workbox-routing';

interface SWClient {
  id: string;
}

interface SWClients {
  claim: () => Promise<void>;
  matchAll: () => Promise<SWClient[]>;
}

interface SWScope extends EventTarget {
  __WB_MANIFEST: Array<PrecacheEntry | string>;
  skipWaiting: () => Promise<void>;
  clients: SWClients;
}

declare const self: SWScope;

const MEDIA_RUNTIME_CACHE = 'sur-media-runtime-v1';
const MEDIA_PATTERN = /\.(?:mp4|mpeg)$/i;

function getExpectedMimeType(pathname: string, existingType: string | null): string {
  if (
    existingType &&
    existingType !== 'application/octet-stream' &&
    !(pathname.toLowerCase().endsWith('.mpeg') && existingType === 'video/mpeg')
  ) {
    return existingType;
  }
  if (pathname.toLowerCase().endsWith('.mp4')) return 'video/mp4';
  if (pathname.toLowerCase().endsWith('.mpeg')) return 'audio/mpeg';
  return existingType || 'application/octet-stream';
}

function withMediaHeaders(response: Response, pathname: string): Response {
  const headers = new Headers(response.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Type', getExpectedMimeType(pathname, headers.get('Content-Type')));
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Activate new service worker immediately and take control of all clients
void self.skipWaiting();
clientsClaim();

self.addEventListener('message', (event: Event) => {
  const messageEvent = event as MessageEvent<{ type?: string }>;
  if (messageEvent.data?.type === 'SKIP_WAITING') {
    void self.skipWaiting();
  }
});

// 1. Register offline Range-Request handler for all local videos (.mp4) and audio (.mpeg)
// Registered BEFORE precacheAndRoute so Range requests receive 206 Partial Content
// instead of full 200 OK responses (required by Chrome Android <video> and <audio>).
registerRoute(
  ({ request, url }) => request.method === 'GET' && MEDIA_PATTERN.test(url.pathname),
  async ({ request, url }) => {
    const pathname = url.pathname;

    // Look up in Workbox precache first, then fallback runtime media cache
    let cachedResponse = await matchPrecache(pathname);
    if (!cachedResponse) {
      const runtimeCache = await caches.open(MEDIA_RUNTIME_CACHE);
      cachedResponse = await runtimeCache.match(pathname);
    }

    // If not cached yet (e.g. dev preview before precache), fetch full 200 and cache it
    if (!cachedResponse) {
      try {
        const fullNetworkResponse = await fetch(new Request(pathname, { cache: 'no-store' }));
        if (fullNetworkResponse.ok && fullNetworkResponse.status === 200) {
          const runtimeCache = await caches.open(MEDIA_RUNTIME_CACHE);
          await runtimeCache.put(pathname, fullNetworkResponse.clone());
          cachedResponse = fullNetworkResponse;
        } else if (request.headers.has('range')) {
          return fetch(request);
        } else {
          return fullNetworkResponse;
        }
      } catch {
        return new Response('Media unavailable offline', {
          status: 503,
          statusText: 'Service Unavailable',
        });
      }
    }

    const normalizedResponse = withMediaHeaders(cachedResponse, pathname);

    if (request.headers.has('range')) {
      const partialResponse = await createPartialResponse(request, normalizedResponse);
      partialResponse.headers.set('Accept-Ranges', 'bytes');
      return partialResponse;
    }

    return normalizedResponse;
  }
);

// 2. Precache app shell, local fonts/icons, and all 69 local assets (~175 MB)
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

// 3. SPA navigation fallback to precached index.html when launching offline
const baseUrl = import.meta.env.BASE_URL;
const escapedBase = baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
registerRoute(
  new NavigationRoute(createHandlerBoundToURL(`${baseUrl}index.html`), {
    denylist: [new RegExp(`^${escapedBase}assets/`), /\/[^/?]+\.[^/]+$/],
  })
);
