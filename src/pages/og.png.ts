// The social sharing card, drawn once at build time.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const el = (style: object, children?: unknown) => ({ type: 'div', key: null, props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async () => {
  const data = await readFile('node_modules/@fontsource/geist/files/geist-latin-600-normal.woff');
  const bar = (left: number, width: number, background: string) => el({ height: 16, marginLeft: left, width, borderRadius: 8, background });
  const svg = await satori(
    el({ width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#08090a', color: '#f7f8f8', fontFamily: 'Geist' }, [
      el({ fontSize: 36 }, 'Anjali Rana'),
      el({ flexDirection: 'column', fontSize: 76, lineHeight: 1.08, letterSpacing: -3 }, [
        el({}, 'Backends for products'),
        el({}, 'that move money.'),
        el({ color: '#8a8f98' }, 'Built faster with AI.'),
      ]),
      el({ flexDirection: 'column', gap: 12 }, [bar(0, 260, '#3a3f46'), bar(260, 220, '#f2685f'), bar(480, 576, '#4fd1b5')]),
    ]) as never,
    { width: 1200, height: 630, fonts: [{ name: 'Geist', data, weight: 600 }] },
  );
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
};
