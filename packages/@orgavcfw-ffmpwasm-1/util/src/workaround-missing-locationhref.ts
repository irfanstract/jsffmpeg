/// <reference no-default-lib="true" />
/// <reference lib="esnext" />
/// <reference lib="webworker" />
/// <reference lib="DOM" />
declare var self: Worker | Window ;



/**
 * a workaround to the Bun/JSC Error `error: undefined is not an object (evaluating 'self.location.href')`
 * 
 * ```typescript
 * import { initLocationHref } from "(this utility module)"
 * 
 * initLocationHref(import.meta)
 * ```
 * 
 * @see
 * ```javascript
 * // a workaround to the Bun/JSC Error `error: undefined is not an object (evaluating 'self.location.href')`
 * if (1) {
 *   void (self.location ??= {
 *     href: import.meta.dirname ,
 *     // pathname: import.meta.dirname ,
 *     search: "" ,
 *     hash: "#" ,
 *   } ) ;
 * }
 * ```
 */
function initLocationHref(site: ImportMeta): void
{
  void ( globalThis.location ??= Object.assign(new Object() as Location , {
    href: site.dirname ,
    protocol: new URL(site.dirname).protocol    ,
    host    : new URL(site.dirname).host        ,
    hostname: new URL(site.dirname).hostname    ,
    origin  : new URL(site.dirname).origin      ,
    port    : new URL(site.dirname).port        ,
    pathname: new URL(site.dirname).pathname    ,
    search  : new URL(site.dirname).search      ,
    hash    : new URL(site.dirname).hash        ,
  } satisfies Partial<Location> ) )
}






export { initLocationHref }
