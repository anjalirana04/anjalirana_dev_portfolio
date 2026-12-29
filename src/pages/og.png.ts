// The social sharing card, drawn once at build time.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const el = (style: object, children?: unknown) => ({ type: 'div', key: null, props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async () => {
  const data = await readFile('node_modules/@fontsource/anek-latin/files/anek-latin-latin-700-normal.woff');
  const dot = (background: string) => el({ width: 84, height: 84, borderRadius: 42, background });
  const line = () => el({ width: 164, height: 14, background: '#ffd3e0' });
  const svg = await satori(
    el({ width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#1f3bff', color: '#fff', fontFamily: 'Anek' }, [
      el({ fontSize: 40 }, 'Anjali Rana'),
      el({ fontSize: 104, lineHeight: 1, maxWidth: 980 }, 'I build the backends that move money.'),
      el({ alignItems: 'center' }, [dot('#fff'), line(), dot('#fff'), line(), dot('#ff4b2b'), line(), dot('#fff'), line(), dot('#0c1033')]),
    ]) as never,
    { width: 1200, height: 630, fonts: [{ name: 'Anek', data, weight: 700 }] },
  );
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
};
