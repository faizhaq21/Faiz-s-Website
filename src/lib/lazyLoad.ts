import { lazy, ComponentType, LazyExoticComponent } from 'react';

/**
 * Wraps React.lazy for modules that expose named exports instead of a default export.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyNamed<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TModule extends Record<TKey, ComponentType<any>>,
  TKey extends keyof TModule
>(
  loader: () => Promise<TModule>,
  exportName: TKey
): LazyExoticComponent<TModule[TKey]> {
  return lazy(() => loader().then((mod) => ({ default: mod[exportName] })));
}

/**
 * Deduplicated chunk prefetcher so repeated hover/focus triggers invoke each dynamic import at most once.
 */
export function createChunkPrefetcher<TKey extends string>(
  loaders: Record<TKey, () => Promise<unknown>>
) {
  const prefetched = new Set<TKey>();

  const prefetch = (key: TKey) => {
    if (prefetched.has(key)) return;
    const loader = loaders[key];
    if (!loader) return;
    prefetched.add(key);
    void loader().catch(() => {
      // Allow retry if a transient network error occurred
      prefetched.delete(key);
    });
  };

  return {
    prefetch,
    hasPrefetched: (key: TKey) => prefetched.has(key)
  };
}
