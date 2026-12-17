'use strict';

/**
 * Run work after the response has been sent without losing it on serverless.
 *
 * On Vercel the function is frozen as soon as the response is flushed, so a bare
 * setImmediate()/un-awaited promise (click tracking, view counters) often never runs.
 * Vercel exposes the per-request `waitUntil` through a global request-context symbol
 * (the same thing `@vercel/functions` reads), which keeps the function alive until the
 * promise settles. Elsewhere (Render, local, tests) the promise simply runs in the background.
 *
 * Must be called synchronously inside the request handler, before the response is sent.
 */
const SYMBOL_FOR_REQ_CONTEXT = Symbol.for('@vercel/request-context');

function getVercelWaitUntil() {
  try {
    const ctx = globalThis[SYMBOL_FOR_REQ_CONTEXT]?.get?.();
    return typeof ctx?.waitUntil === 'function' ? ctx.waitUntil.bind(ctx) : null;
  } catch (_e) {
    return null;
  }
}

function runInBackground(task, onError) {
  const promise = Promise.resolve()
    .then(task)
    .catch((err) => {
      if (typeof onError === 'function') onError(err);
    });
  const waitUntil = getVercelWaitUntil();
  if (waitUntil) {
    try {
      waitUntil(promise);
    } catch (_e) {}
  }
  return promise;
}

module.exports = { runInBackground };
