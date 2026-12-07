import { useEffect } from 'react';

// Controller: starts the design kit's behaviour once React has put the page in the DOM.
// The kit's modules (nav sheet, form checks, hover layer, hero entrance, moments, diagram drawing)
// read the page when they load, so they are imported after the first render, once per page load.
const KIT_MODULES = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

let started = false;

export function useDesignKit() {
  useEffect(() => {
    if (started) return;   // React StrictMode runs effects twice in development
    started = true;
    KIT_MODULES.reduce(
      (chain, src) => chain.then(() => import(/* @vite-ignore */ src)).catch((e) => console.warn(`design kit: ${src}`, e)),
      Promise.resolve(),
    );
  }, []);
}
