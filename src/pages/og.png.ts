// The social sharing card, drawn once at build time.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const el = (style: object, children?: unknown) => ({ type: 'div', key: null, props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async () => {
  const data = await readFile('node_modules/@fontsource/geist/files/geist-latin-600-normal.woff');
  const svg = await satori(
    el({ width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#f3f6fb', color: '#131b2e', fontFamily: 'Geist', borderBottom: '20px solid #1f55d0' }, [
      el({ flexDirection: 'column' }, [
        el({ fontSize: 40 }, 'Hey, I am'),
        el({ fontSize: 124, letterSpacing: -5, lineHeight: 1.1, color: '#1f55d0' }, 'Anjali Rana'),
      ]),
      el({ flexDirection: 'column', fontSize: 50, lineHeight: 1.25, letterSpacing: -1 }, [
        el({}, 'I build Node.js backends and wallets,'),
        el({ color: '#0b7d84' }, 'and I ship them faster with AI.'),
      ]),
    ]) as never,
    { width: 1200, height: 630, fonts: [{ name: 'Geist', data, weight: 600 }] },
  );
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
};
