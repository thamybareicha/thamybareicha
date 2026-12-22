// Draws every image used in README.md, from content.mjs.
//   npm install && npx playwright install chromium && npm run build
// Output: ../desktop and ../phone. Files ending in -dark are for GitHub's dark theme.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { chromium } from 'playwright'
import * as c from './content.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const asset = (name) => readFileSync(join(here, 'assets', name)).toString('base64')
const pic = (id) => `data:image/webp;base64,${asset(id + '.webp')}`

const FORMATS = {
  desktop: { width: 846, scale: 2 }, // GitHub shows the README at about 846px
  phone: { width: 360, scale: 3 },
}
const THEMES = {
  light: { text: '#14103A', panel: '#EFEDF8', line: 'rgba(20,16,58,.16)' },
  dark: { text: '#E6EDF3', panel: '#1B1A3A', line: 'rgba(230,237,243,.22)' },
}

const css = `
@font-face { font-family: 'Mona Sans'; src: url(data:font/woff2;base64,${asset('mona-sans.woff2')}); font-weight: 200 900; font-stretch: 75% 125% }
* { box-sizing: border-box; margin: 0 }
body { font-family: 'Mona Sans', sans-serif; background: transparent; -webkit-font-smoothing: antialiased }
#shot { overflow: hidden }
h1, h2, .big { font-weight: 900; font-stretch: 118%; line-height: 1; letter-spacing: -.04em }`

const heading = (text, m) => `<h2 style="font-size: ${m ? 34 : 46}px; padding: 4px 0 6px">${text}</h2>`

const heroBase = (m) => `<div style="position: relative; height: ${m ? 460 : 440}px; border-radius: ${m ? 26 : 32}px; color: #FFFFFF; background: radial-gradient(ellipse 60% 80% at ${m ? '50% 78%' : '74% 56%'}, #7F76FF 0%, #4438F5 42%, #2F22E8 80%)">
  <h1 style="position: absolute; left: ${m ? 22 : 40}px; top: ${m ? 28 : 44}px; font-size: ${m ? 54 : 74}px; line-height: .9; letter-spacing: -.045em; font-stretch: ${m ? 118 : 122}%">${c.hero.title.join('<br>')}</h1>
  <p style="position: absolute; left: ${m ? 23 : 42}px; ${m ? 'top: 144px; width: 300px; font-size: 16px' : 'bottom: 36px; width: 330px; font-size: 18px'}; line-height: 1.4"><strong>${c.hero.name}</strong><br>${c.hero.text}</p>
</div>`

const about = (m) => `<div style="border-radius: ${m ? 24 : 28}px; padding: ${m ? '24px 22px 26px' : '34px 38px 36px'}; background: var(--panel)">
  <h2 style="font-size: ${m ? 27 : 36}px; margin-bottom: ${m ? 12 : 16}px">${c.about.title}</h2>
  <p style="font-size: ${m ? 16 : 19}px; line-height: 1.5">${c.about.text}</p>
</div>`

// Two per row, touching (or one, when `wide`). The gap between tiles is transparent space inside each image.
const product = (p, i, m) => {
  const g = m ? 5 : 7
  const side = p.wide ? '0 0 0 0' : `0 ${i % 2 ? 0 : g}px ${g * 2}px ${i % 2 ? g : 0}px`
  return `<div style="padding: ${side}"><div style="position: relative; overflow: hidden; height: ${m ? (p.wide ? 170 : 212) : (p.wide ? 270 : 300)}px; border-radius: ${m ? 22 : 28}px; padding: ${m ? '18px 14px 0 16px' : '28px 30px'}; color: ${p.fg}; background: radial-gradient(circle at 76% 76%, ${p.light}, ${p.bg} 64%)">
    <strong class="big" style="display: block; font-size: ${m ? 22 : 42}px">${p.name}</strong>
    <span style="display: block; margin-top: ${m ? 7 : 12}px; max-width: ${m ? (p.wide ? '170px' : 'none') : (p.wide ? '330px' : '260px')}; font-size: ${m ? 13 : 17}px; line-height: 1.35; font-weight: 500">${p.text}</span>
    <img src="${pic(p.id)}" alt="" style="position: absolute; width: ${p.size[m ? 1 : 0]}px; right: ${p.wide ? (m ? 6 : 40) : m ? -8 : -14}px; bottom: ${m ? -14 : -34}px; filter: drop-shadow(0 ${m ? '10px 10px' : '24px 20px'} rgba(8,3,50,.3))">
  </div></div>`
}

const stack = (m) => `<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: ${m ? 10 : 14}px">${c.stack.map((s, i) => {
  const big = i < 2
  const span = m ? (i === 4 ? 6 : 3) : big ? 3 : 2
  const size = m ? 19.5 : big ? 40 : 28
  return `<div style="grid-column: span ${span}; border-radius: ${m ? 22 : 28}px; padding: ${m ? '18px 14px 20px 16px' : '26px 28px 30px'}; background: ${s.bg}; color: ${s.fg}">
    <strong style="display: block; font-size: ${m ? 14 : 17}px; margin-bottom: ${m ? 10 : 16}px">${s.name}</strong>
    <div style="font-weight: 900; font-stretch: ${m ? 100 : 112}%; font-size: ${size}px; line-height: ${m ? 1.24 : 1.16}; letter-spacing: -.03em; ${m && i === 4 ? 'display: flex; justify-content: space-between' : ''}">${s.items.map((x) => `<span style="display: block; white-space: nowrap">${x}</span>`).join('')}</div>
  </div>`
}).join('')}</div>`

const studying = (m) => `<div style="border-radius: ${m ? 26 : 32}px; padding: ${m ? '26px 22px' : '38px 40px 36px'}; color: #3A0A22; background: radial-gradient(circle at 86% 10%, #FFD9E7, #FF8FBB 60%)">
  <h2 style="font-size: ${m ? 32 : 46}px; margin-bottom: ${m ? 22 : 30}px">${c.studying.title}</h2>
  <div style="display: grid; grid-template-columns: repeat(${m ? 1 : 3}, minmax(0, 1fr)); gap: ${m ? 18 : 28}px">${c.studying.topics.map(([n, t]) => `<div><strong class="big" style="display: block; font-size: ${m ? 34 : 44}px">${n}</strong><span style="display: block; margin-top: ${m ? 6 : 12}px; font-size: ${m ? 16 : 17}px; line-height: 1.4">${t}</span></div>`).join('')}</div>
  <div style="display: grid; grid-template-columns: repeat(${m ? 1 : 3}, minmax(0, 1fr)); gap: ${m ? 12 : 28}px; margin-top: ${m ? 24 : 32}px; padding-top: ${m ? 20 : 22}px; border-top: 1.5px solid rgba(58,10,34,.28); font-size: ${m ? 16 : 17}px; line-height: 1.45">${c.studying.facts.map(([n, t]) => `<span><strong>${n}</strong><br>${t}</span>`).join('')}</div>
</div>`

const experience = (m) => `<div>${c.experience.map(([when, role, place, text]) => `<div style="display: grid; grid-template-columns: ${m ? '1fr' : '150px 1fr'}; gap: ${m ? 3 : 20}px; padding: ${m ? 16 : 18}px 0; border-top: 1.5px solid var(--line); font-size: ${m ? 16 : 17}px; line-height: 1.45"><span style="font-weight: 600">${when}</span><span><strong style="font-size: ${m ? 20 : 21}px; line-height: 1.3; font-weight: 800; letter-spacing: -.015em">${role}</strong><br><strong>${place}.</strong> ${text}</span></div>`).join('')}</div>`

const button = ([, long, short, bg, fg, down], i, m) => {
  const g = m ? 4 : 6, k = i % 3
  const icon = `<svg width="${m ? 13 : 17}" height="${m ? 13 : 17}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v8M4.5 7 8 10.5 11.500 7M3 14h10"/></svg>`
  return `<div style="padding: 0 ${[g * 1.33, g * .67, 0][k]}px 0 ${[0, g * .67, g * 1.33][k]}px"><div style="display: flex; justify-content: center; align-items: center; gap: ${m ? 6 : 10}px; height: ${m ? 44 : 56}px; border-radius: 99px; background: ${bg}; color: ${fg}; font-weight: 800; font-size: ${m ? 14.5 : 18}px; white-space: nowrap">${m ? short : long}${down ? icon : ''}</div></div>`
}

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})

for (const [format, { width, scale }] of Object.entries(FORMATS)) {
  const m = format === 'phone'
  const out = join(here, '..', format)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: scale })

  // Renders one piece of HTML and returns it as a WebP with a transparent background
  const shot = async (html, w = width, theme = 'light') => {
    const t = THEMES[theme]
    await page.setContent(`<style>${css}</style><div id="shot" style="width: ${w}px; color: ${t.text}; --panel: ${t.panel}; --line: ${t.line}">${html}</div>`)
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
    const png = await page.locator('#shot').screenshot({ omitBackground: true })
    const webp = await page.evaluate(async (src) => {
      const i = new Image(); i.src = src; await i.decode()
      const k = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height })
      k.getContext('2d').drawImage(i, 0, 0)
      return k.toDataURL('image/webp', 0.92)
    }, 'data:image/png;base64,' + png.toString('base64'))
    return webp
  }
  const save = async (name, ...args) => writeFileSync(join(out, name + '.webp'), Buffer.from((await shot(...args)).split(',')[1], 'base64'))
  const both = async (name, html) => { await save(name, html); await save(name + '-dark', html, width, 'dark') }

  // Hero: the four layers open and close, so it is an SVG with CSS animation
  const [h, w, x, y] = m ? [460, 356, 2, 196] : [440, 560, 378, 14]
  const lh = (w * 1290) / 1500
  const open = m ? [-3, 2, 8, 14] : [-14, -1, 12, 25]
  const closed = m ? [2, 4, 7, 10] : [-3, 2, 7, 12]
  const layers = ['layer-interface', 'layer-server', 'layer-ai', 'layer-data']
  const px = (p) => ((p * lh) / 100).toFixed(1) + 'px'
  writeFileSync(join(out, 'hero.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${h}" width="${width}" height="${h}" role="img" aria-label="${c.hero.title.join(' ')}">
<style>${layers.map((_, i) => `.l${i}{transform:translateY(${px(open[i])});animation:l${i} 8s cubic-bezier(.6,0,.2,1) infinite}@keyframes l${i}{0%,100%{transform:translateY(${px(closed[i])})}35%,70%{transform:translateY(${px(open[i])})}}`).join('')}@media(prefers-reduced-motion:reduce){image{animation:none!important}}</style>
<clipPath id="c"><rect width="${width}" height="${h}" rx="${m ? 26 : 32}"/></clipPath>
<g clip-path="url(#c)"><image href="${await shot(heroBase(m))}" width="${width}" height="${h}"/>
${layers.map((id, i) => `<image class="l${i}" href="${pic(id)}" x="${x}" y="${y}" width="${w}" height="${lh.toFixed(1)}"/>`).reverse().join('\n')}</g>
</svg>
`)

  for (const [id, text] of c.headings) await both('title-' + id, heading(text, m))
  await both('about', about(m))
  await both('experience', experience(m))
  await save('stack', stack(m))
  await save('studying', studying(m))
  for (const [i, p] of c.products.entries()) await save(p.id, product(p, i, m), p.wide ? width : width / 2)
  for (const [i, b] of c.buttons.entries()) await save(b[0], button(b, i, m), width / 3)
  await page.close()
  console.log(format, 'done')
}
await browser.close()
