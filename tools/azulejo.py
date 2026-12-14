# Eget andalusiskt kakelmönster (geometriskt, ritat från grunden). 64x64-ruta.
K, C, A, G = "#f7f3ea", "#1d4f91", "#d9a441", "#2f4a2c"
def star(cx, cy, r, fill):
    import math
    pts = []
    for i in range(16):
        ang = math.pi/8*i - math.pi/2
        rr = r if i % 2 == 0 else r*0.55
        pts.append(f"{cx+rr*math.cos(ang):.2f},{cy+rr*math.sin(ang):.2f}")
    return f'<polygon points="{" ".join(pts)}" fill="{fill}"/>'
def tile(size=64):
    s = []
    s.append(f'<rect width="64" height="64" fill="{K}"/>')
    # hörnens kvartscirklar bildar hela cirklar där plattorna möts
    for x, y in [(0,0),(64,0),(0,64),(64,64)]:
        s.append(f'<circle cx="{x}" cy="{y}" r="17" fill="{C}"/>')
        s.append(f'<circle cx="{x}" cy="{y}" r="11" fill="{K}"/>')
        s.append(f'<circle cx="{x}" cy="{y}" r="6" fill="{A}"/>')
    # diagonal ram (romb) som binder ihop plattorna till ett mönster
    s.append(f'<path d="M32 3 L61 32 L32 61 L3 32 Z" fill="none" stroke="{C}" stroke-width="2.2"/>')
    s.append(f'<path d="M32 9 L55 32 L32 55 L9 32 Z" fill="none" stroke="{A}" stroke-width="1.2"/>')
    # mittkanternas små blad
    for x, y, rot in [(32,0,0),(32,64,0),(0,32,90),(64,32,90)]:
        s.append(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="3.2" transform="rotate({rot} {x} {y})" fill="{G}"/>')
    # mittstjärna
    s.append(f'<circle cx="32" cy="32" r="15" fill="{C}"/>')
    s.append(star(32, 32, 14, K))
    s.append(f'<circle cx="32" cy="32" r="5" fill="{A}"/>')
    s.append(f'<circle cx="32" cy="32" r="1.8" fill="{C}"/>')
    # tunn fog
    s.append(f'<rect x=".5" y=".5" width="63" height="63" fill="none" stroke="{C}" stroke-opacity=".18"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}">' + "".join(s) + "</svg>"
open('/tmp/az/tile.svg','w').write(tile())
html = f'<html><body style="margin:0;background:#f7f3ea"><div style="height:40px;background:url(tile.svg) 0 0/40px 40px repeat-x"></div><div style="height:200px;margin-top:20px;background:url(tile.svg) 0 0/64px 64px"></div></body></html>'
open('/tmp/az/t.html','w').write(html)
