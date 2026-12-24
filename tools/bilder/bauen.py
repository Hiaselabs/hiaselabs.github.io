#!/usr/bin/env python3
"""Baut img/klar-*, wetter-*, laerm-*, ram-* und carport-* aus echten App-Aufnahmen.
Aufruf: python3 tools/bilder/bauen.py WETTER_DIR RAM_DIR CARPORT_HTML [JS_DIR]
  WETTER_DIR   Zweig „vorschau“ von wetter-widget
  RAM_DIR      entpacktes RamWaechter-Selbsttest.zip aus dem Release von RAM-usage-task-manager
  CARPORT_HTML index.html von Carport-Planer
  JS_DIR       optional: three.min.js und OrbitControls.js für den Bau ohne CDN
KlarTastatur und Lärmwächter kommen aus tools/bilder/roh/ (Workflow „App-Bilder“)."""
import io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
W, R, C = (Path(a).resolve() for a in sys.argv[1:4])
JS = Path(sys.argv[4]).resolve() if len(sys.argv) > 4 else None
ROOT = Path(__file__).resolve().parents[2]; ROH = ROOT/'tools/bilder/roh'; IMG = ROOT/'img'
CSS = '''@font-face{font-family:I;src:url(%s)}*{box-sizing:border-box;margin:0}
body{width:1280px;height:800px;overflow:hidden;font-family:I,sans-serif;position:relative}img{display:block}
.ph{position:absolute;background:#05080a;border:9px solid #05080a;border-radius:44px;overflow:hidden;box-shadow:0 0 0 2px #ffffff2e,0 30px 70px #0009}
.ph img{width:100%%}''' % (ROOT/'fonts/Inter.woff').as_uri()
def save(png, name, q=86):
    Image.open(io.BytesIO(png)).convert('RGB').save(IMG/f'{name}.webp', quality=q, method=6); print(name)
def u(p): return p.as_uri()
def tast(x, rows, img):
    txt = ''.join(f'<p>{t}</p>' for t in rows)
    return f'<div class="ph k" style="left:{x}px"><div class="t"><div class="f">{txt}</div></div><img src="{u(ROH/img)}"></div>'
klar = '''<style>body{background:radial-gradient(900px 600px at 50% 110%,#1d6f69,#0b2226 60%,#081417)}
.k{top:60px;width:606px}.t{height:210px;display:flex;align-items:flex-end;padding:22px;background:#0c1417}
.f{width:100%;border:2px solid #5fd6c6;border-radius:24px;padding:20px 24px;color:#eef6f5;font-size:32px;line-height:1.3}
.f i{display:inline-block;width:3px;height:34px;background:#5fd6c6;vertical-align:-6px;margin-left:8px}
.f u{text-decoration:underline wavy #6ea8ff 2px;text-underline-offset:6px}</style>''' \
  + tast(23, ['I hob heid koa<i></i>'], 'bairisch.webp') + tast(651, ['Alles gute zum <u>geburtstag</u><i></i>'], 'emoji_vorschlag.webp')
klar2 = '''<style>body{background:radial-gradient(900px 600px at 50% 0,#1d6f69,#0b2226 60%,#081417)}img{position:absolute;width:600px;border-radius:26px;box-shadow:0 24px 60px #0009}</style>''' \
  + ''.join(f'<img src="{u(ROH/f)}" style="left:{x}px;top:{y}px">' for f, x, y in [('leer.webp',27,20),('emojis.webp',653,20),('vorschlaege.webp',27,409),('bairisch.webp',653,409)])
wet = '''<style>body{background:linear-gradient(160deg,#1c5fa8,#4b8fc9 45%,#e9b872)}
img{position:absolute;width:570px;filter:drop-shadow(0 16px 26px #0005)}</style>''' \
  + ''.join(f'<img src="{u(W/f)}.png" style="left:{x}px;top:{y}px">' for f, x, y in [
    ('leiste-und-tage',50,36),('drei-tage-sommer',50,339),('leiste-und-tage-durchsichtig',50,515),
    ('leiste-dunkel',660,36),('drei-tage',660,180),('nacht-automatisch',660,356),('leiste-winter',660,659)])
lae = '''<style>body{background:radial-gradient(1000px 700px at 50% 100%,#7a2230,#241a3a 55%,#0e1120)}.ph{width:380px;height:826px}</style>''' \
  + ''.join(f'<div class="ph" style="left:{x}px;top:{y}px"><img src="{u(ROH/f)}"></div>' for f, x, y in [
    ('laerm_ruhig_dunkel.webp',35,80),('laerm_laut_dunkel.webp',450,40),('laerm_laut_hell.webp',865,80)])
def ausschnitt(y, h, top): return f'<div class="p" style="top:{top}px;height:{h}px;background-image:url({u(R/"1-uebersicht.png")});background-position:0 -{y}px"></div>'
ram = '''<style>body{background:linear-gradient(150deg,#0f2e63,#1e5fd0)}.p{position:absolute;left:130px;width:1020px;border-radius:12px;box-shadow:0 14px 40px #0006}</style>''' \
  + ausschnitt(0, 280, 24) + ausschnitt(662, 466, 316)
ram2 = f'<style>body{{background:linear-gradient(150deg,#0f2e63,#1e5fd0)}}img{{position:absolute;left:126px;top:25px;border-radius:8px;box-shadow:0 20px 50px #0007}}</style><img src="{u(R/"2-apps.png")}">'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox','--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width':1280,'height':800})
    tmp = Path('/tmp/hl-bild.html')
    for name, html in [('klar-1',klar),('klar-2',klar2),('wetter-1',wet),('laerm-1',lae),('ram-1',ram),('ram-2',ram2)]:
        tmp.write_text(f'<!doctype html><meta charset=utf-8><style>{CSS}</style>{html}', encoding='utf8')
        pg.goto(tmp.as_uri(), wait_until='load'); pg.wait_for_timeout(300); save(pg.screenshot(), name)
    for (w, h, s, name, view, tab) in [(1280,800,1,'carport-1','Vom Tor','2'),(1280,800,1,'carport-2','Plan','5'),(390,844,2,'carport-3','Wie Foto','3')]:
        c = b.new_page(viewport={'width':w,'height':h}, device_scale_factor=s)
        if JS:
            for f in ('three.min.js','OrbitControls.js'): c.route('**/'+f, (lambda f: lambda r: r.fulfill(path=str(JS/f), content_type='text/javascript'))(f))
        c.goto(C.as_uri()); c.wait_for_timeout(2500)
        c.evaluate('''([v,t])=>{const B=[...document.querySelectorAll('button')];B.find(b=>b.innerText.trim()===v)?.click();
          B.find(b=>new RegExp('^'+t+'\\\\s*[A-Z]').test(b.innerText.trim()))?.click();
          const l=document.getElementById('ovLabels');if(l&&l.checked)l.click();}''', [view, tab])
        c.wait_for_timeout(4000); save(c.screenshot(), name); c.close()
    b.close()
def hoch(src, name, w, h): 
    i = Image.open(src).convert('RGB'); i = i.crop((0,0,i.width,round(i.width*1688/780)))
    if i.width > w: i = i.resize((w,h), Image.LANCZOS)
    i.save(IMG/f'{name}.webp', quality=86, method=6); print(name)
hoch(ROH/'laerm_laut_dunkel.webp','laerm-2',780,1688); hoch(ROH/'laerm_laut_hell.webp','laerm-3',780,1688); hoch(W/'app.png','wetter-2',780,1688)
