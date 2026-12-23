#!/usr/bin/env python3
"""Gera estaticos.html (anúncios de bonés trucker e camisas personalizadas) e fotografa cada peça em PNG.
uso: python3 gerar.py   (precisa do Playwright; as fontes vêm do Google Fonts)"""
from pathlib import Path

AQUI = Path(__file__).parent
LOGO_B = '../../manual-seven/logo/svg/seven-horizontal-branco.svg'
LOGO_V = '../../manual-seven/logo/svg/seven-horizontal-verde.svg'
SIMB_V = '../../manual-seven/logo/svg/seven-simbolo-verde.svg'
VS, VP, VC, CR = '#07583F', '#043D2D', '#DCEBE3', '#F3EFE3'

ZAP = ('<svg width="56" height="56" viewBox="0 0 32 32" fill="#043D2D"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3.3 29l6.6-1.7c1.9 1 4 '
       '1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 10 10.1 5.3 16 '
       '5.3S26.7 10 26.7 15.8 21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 '
       '0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 '
       '5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>')


def bone(w, frente='#F7F5EF', tela='#1d1d1d', aba=VP, logo=SIMB_V, gira=0, uid='a'):
    """Boné trucker visto de 3/4: frente de espuma clara com a logo, tela atrás, aba curva."""
    return f'''<svg width="{w}" viewBox="0 0 600 470" style="transform:rotate({gira}deg);overflow:visible">
 <defs>
  <pattern id="tela{uid}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
   <rect width="14" height="14" fill="{tela}"/><circle cx="7" cy="7" r="3.4" fill="#000" opacity=".55"/></pattern>
  <linearGradient id="fr{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="{frente}"/><stop offset="1" stop-color="#cfcabd"/></linearGradient>
  <linearGradient id="ab{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{aba}"/><stop offset="1" stop-color="#021f17"/></linearGradient>
  <radialGradient id="sb{uid}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="300" cy="440" rx="250" ry="26" fill="url(#sb{uid})"/>
 <!-- tela (parte de trás) -->
 <path d="M300 70 C420 70 515 150 530 270 L535 330 C470 345 400 350 330 348 L300 80 Z" fill="url(#tela{uid})"/>
 <path d="M300 70 C420 70 515 150 530 270 L535 330" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>
 <!-- frente de espuma -->
 <path d="M300 70 C200 70 110 140 92 260 L86 335 C170 352 260 356 340 350 C348 250 335 140 300 70 Z" fill="url(#fr{uid})"/>
 <path d="M300 70 C330 140 345 250 340 350" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
 <!-- botão do topo e costuras -->
 <ellipse cx="300" cy="72" rx="20" ry="9" fill="{aba}"/>
 <path d="M100 330 C180 345 260 350 338 344" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3" stroke-dasharray="7 6"/>
 <!-- logo na frente (DTF) -->
 <image href="{logo}" x="148" y="160" width="150" height="138" preserveAspectRatio="xMidYMid meet" transform="rotate(-3 223 229) skewY(2)"/>
 <!-- aba -->
 <path d="M70 330 C40 345 18 372 30 392 C60 420 220 430 330 412 C390 402 420 380 405 360 C330 368 200 360 70 330 Z" fill="url(#ab{uid})"/>
 <path d="M60 343 C150 370 280 378 398 366" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3" stroke-dasharray="7 6"/>
</svg>'''


def camisa(w, cor='#F7F5EF', gola='#e6e1d5', logo=LOGO_V, gira=0, uid='a', costas=False):
    return f'''<svg width="{w}" viewBox="0 0 600 640" style="transform:rotate({gira}deg);overflow:visible">
 <defs>
  <linearGradient id="cm{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
  <radialGradient id="sc{uid}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="300" cy="620" rx="230" ry="22" fill="url(#sc{uid})"/>
 <path d="M205 40 C240 62 360 62 395 40 L505 85 L575 215 L480 262 L455 205 L455 600 C370 615 230 615 145 600 L145 205 L120 262 L25 215 L95 85 Z" fill="{cor}"/>
 <path d="M205 40 C240 62 360 62 395 40 L505 85 L575 215 L480 262 L455 205 L455 600 C370 615 230 615 145 600 L145 205 L120 262 L25 215 L95 85 Z" fill="url(#cm{uid})"/>
 <path d="M205 40 C235 95 365 95 395 40 C360 58 240 58 205 40 Z" fill="{gola}"/>
 <path d="M145 205 L145 600 M455 205 L455 600" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
 <path d="M120 262 L145 205 M480 262 L455 205" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
 {'<image href="%s" x="175" y="190" width="250" height="70" preserveAspectRatio="xMidYMid meet"/>' % logo if not costas else '<image href="%s" x="160" y="170" width="280" height="260" preserveAspectRatio="xMidYMid meet"/>' % logo}
</svg>'''


def cabeca():
    return f'<div class="topo"><img src="{LOGO_B}" style="width:300px"></div>'


def cta(txt='CHAMA NO WHATSAPP'):
    return f'<div class="cta">{ZAP}{txt}</div>'


SEC = []
def sec(id, h, corpo, bg=VS):
    SEC.append(f'<section id="{id}" style="width:1080px;height:{h}px;background:{bg}"><div class="faixas"></div>{corpo}</section>')


# ---------------- BONÉS ----------------
trio_bones = (lambda s: f'''<div class="trio" style="transform:scale({s})">
  <div style="position:absolute;left:40px;top:70px">{bone(430, frente="#F7F5EF", tela="#2a2a2a", aba="#1b1b1b", uid="b1", gira=-8)}</div>
  <div style="position:absolute;left:520px;top:80px">{bone(430, frente="#F7F5EF", tela=VP, aba=VP, uid="b3", gira=7)}</div>
  <div style="position:absolute;left:250px;top:20px">{bone(520, uid="b2")}</div></div>''')

oferta_bone = '''<div class="sub">15 bonés trucker com a sua logo por</div>
  <div class="preco">R$ 450</div>
  <div class="cada">sai <b>R$ 30</b> cada</div>
  <div class="pilulas"><span class="pil">PACOTE COM 15</span><span class="pil">LOGO EM DTF TÊXTIL</span></div>'''

sec('bones-a-feed', 1350, f'''{cabeca()}
 <div style="position:absolute;left:0;top:150px;width:1080px;height:520px">{trio_bones(0.92)}</div>
 <div class="bloco" style="top:690px">{oferta_bone}{cta()}</div>''')
sec('bones-a-stories', 1920, f'''{cabeca()}
 <div class="tit" style="position:absolute;top:210px;width:100%;text-align:center">Bonés trucker<br>personalizados</div>
 <div style="position:absolute;left:0;top:470px;width:1080px;height:560px">{trio_bones(1)}</div>
 <div class="bloco" style="top:1080px">{oferta_bone}{cta()}</div>''')

beneficios = '''<div class="lista">
  <div><i>✓</i><span><b>Cores vivas</b> e degradês, do jeito que a sua logo é</span></div>
  <div><i>✓</i><span><b>Detalhes finos</b> e letras pequenas bem nítidos</span></div>
  <div><i>✓</i><span><b>Acabamento flexível</b>, acompanha a curva do boné</span></div>
  <div><i>✓</i><span>Ideal para <b>equipe, evento e brinde</b></span></div>
 </div>'''
sec('bones-b-feed', 1350, f'''{cabeca()}
 <div class="bloco" style="top:190px"><div class="tit">Sua marca na<br>cabeça da galera</div></div>
 <div style="position:absolute;left:300px;top:430px">{bone(480, uid="c1")}</div>
 <div class="selo" style="left:700px;top:470px">DTF<br><small>têxtil</small></div>
 <div class="bloco" style="top:840px">{beneficios}<div class="linha-preco">15 por <b>R$ 450</b> · R$ 30 cada</div>{cta()}</div>''')
sec('bones-b-stories', 1920, f'''{cabeca()}
 <div class="bloco" style="top:230px"><div class="tit">Sua marca na<br>cabeça da galera</div></div>
 <div style="position:absolute;left:250px;top:520px">{bone(580, uid="c2")}</div>
 <div class="selo" style="left:720px;top:560px">DTF<br><small>têxtil</small></div>
 <div class="bloco" style="top:1040px">{beneficios}<div class="linha-preco">15 por <b>R$ 450</b> · R$ 30 cada</div>{cta()}</div>''')

# ---------------- CAMISAS ----------------
duo_camisas = (lambda s: f'''<div class="trio" style="transform:scale({s})">
  <div style="position:absolute;left:70px;top:60px">{camisa(440, cor=VP, gola="#03291f", logo=LOGO_B, uid="k1", gira=-7)}</div>
  <div style="position:absolute;left:520px;top:60px">{camisa(440, cor="#1b1b1b", gola="#0e0e0e", logo=LOGO_B, uid="k3", gira=7)}</div>
  <div style="position:absolute;left:270px;top:10px">{camisa(520, uid="k2")}</div></div>''')

sec('camisas-a-feed', 1350, f'''{cabeca()}
 <div style="position:absolute;left:0;top:150px;width:1080px;height:600px">{duo_camisas(0.9)}</div>
 <div class="bloco" style="top:760px"><div class="tit">Camisas<br>personalizadas</div>
  <div class="sub" style="margin-bottom:34px">com a sua marca, pra sua equipe ou evento</div>{cta('PEÇA SEU ORÇAMENTO')}</div>''')
sec('camisas-a-stories', 1920, f'''{cabeca()}
 <div class="bloco" style="top:220px"><div class="tit">Camisas<br>personalizadas</div><div class="sub">com a sua marca</div></div>
 <div style="position:absolute;left:0;top:560px;width:1080px;height:640px">{duo_camisas(1)}</div>
 <div class="bloco" style="top:1260px"><div class="pilulas" style="flex-wrap:wrap"><span class="pil">UNIFORME</span><span class="pil">EVENTO</span><span class="pil">EQUIPE</span></div>{cta('PEÇA SEU ORÇAMENTO')}</div>''')

usos = '''<div class="usos">
  <span><b>Uniforme</b><small>a equipe com cara de marca</small></span>
  <span><b>Eventos</b><small>todo mundo identificado</small></span>
  <span><b>Times e grupos</b><small>do esporte à turma</small></span>
  <span><b>Brindes</b><small>a marca vai junto</small></span>
 </div>'''
sec('camisas-b-feed', 1350, f'''{cabeca()}
 <div class="bloco" style="top:180px"><div class="tit">Pra que serve<br>sua camisa?</div></div>
 <div class="bloco" style="top:470px">{usos}<div style="height:50px"></div>{cta('PEÇA SEU ORÇAMENTO')}</div>''')
sec('camisas-b-stories', 1920, f'''{cabeca()}
 <div class="bloco" style="top:220px"><div class="tit">Pra que serve<br>sua camisa?</div></div>
 <div style="position:absolute;left:330px;top:500px">{camisa(420, cor=CR, logo=LOGO_V, uid="m1")}</div>
 <div class="bloco" style="top:1000px">{usos}<div style="height:50px"></div>{cta('PEÇA SEU ORÇAMENTO')}</div>''')

CSS = '''*{margin:0;padding:0;box-sizing:border-box} body{background:#111;font-family:'Instrument Sans',sans-serif;color:#fff}
section{position:relative;overflow:hidden;margin-bottom:40px}
.topo{position:absolute;top:64px;left:390px;z-index:2}
.faixas::before,.faixas::after{content:'';position:absolute;width:640px;height:1700px;background:#DCEBE3;opacity:.06;transform:skewX(-29.5deg)}
.faixas::before{left:-260px;top:-300px} .faixas::after{left:780px;top:700px}
.trio{position:relative;width:1080px;height:100%;transform-origin:50% 0}
.bloco{position:absolute;left:0;width:100%;text-align:center;padding:0 70px}
.sub{font-weight:500;font-size:50px;color:#F3EFE3;line-height:1.2}
.tit{font-weight:700;font-size:100px;line-height:1.02;letter-spacing:-.02em;margin-bottom:22px}
.preco{font-weight:700;font-size:250px;line-height:1;color:#DCEBE3;letter-spacing:-.035em;margin:4px 0 6px}
.cada{font-weight:500;font-size:56px;color:#F3EFE3;margin-bottom:30px} .cada b{color:#fff;font-weight:700}
.pilulas{display:flex;gap:22px;justify-content:center;margin-bottom:40px}
.pil{background:#DCEBE3;color:#043D2D;font-weight:700;font-size:44px;padding:16px 34px 18px;border-radius:999px;letter-spacing:.02em;white-space:nowrap}
.cta{display:inline-flex;align-items:center;gap:20px;background:#F3EFE3;color:#043D2D;font-weight:700;font-size:54px;padding:26px 54px 28px;border-radius:999px;letter-spacing:.02em}
.lista{display:flex;flex-direction:column;gap:22px;text-align:left;margin:0 auto 34px;max-width:880px}
.lista div{display:flex;gap:24px;align-items:center;font-size:44px;line-height:1.2;color:#F3EFE3}
.lista i{font-style:normal;flex:none;width:64px;height:64px;border-radius:50%;background:#DCEBE3;color:#043D2D;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:38px}
.lista b{color:#fff}
.linha-preco{font-size:58px;font-weight:500;margin-bottom:34px;color:#F3EFE3} .linha-preco b{font-weight:700;color:#DCEBE3;font-size:72px}
.selo{position:absolute;width:190px;height:190px;border-radius:50%;background:#DCEBE3;color:#043D2D;font-weight:700;font-size:58px;line-height:.95;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(12deg);box-shadow:0 16px 40px rgba(0,0,0,.3)}
.selo small{font-size:34px;font-weight:600}
.usos{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.usos span{background:rgba(220,235,227,.12);border:3px solid rgba(220,235,227,.35);border-radius:34px;padding:46px 20px;display:flex;flex-direction:column;align-items:center}
.usos b{font-size:58px} .usos small{font-size:32px;color:#DCEBE3;margin-top:10px}
section[id$="-stories"] .usos span{padding:56px 20px}'''

html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap">
<style>{CSS}</style></head><body>
{chr(10).join(SEC)}
</body></html>'''
(AQUI / 'estaticos.html').write_text(html, encoding='utf-8')

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    pg.goto((AQUI / 'estaticos.html').resolve().as_uri()); pg.wait_for_timeout(1500)
    pg.evaluate('document.fonts.ready')
    (AQUI / 'png').mkdir(exist_ok=True)
    for el in pg.query_selector_all('section'):
        id = el.get_attribute('id'); el.screenshot(path=str(AQUI / 'png' / f'{id}.png')); print(id)
    b.close()
