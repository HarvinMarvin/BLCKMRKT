#!/usr/bin/env python3
"""Prepara le pagine del repository per gli artefatti (THE GAME e FLOW).

I file del repository hanno tutte le illustrazioni dentro (data URI): THE GAME supera
i 32 MB che un artefatto accetta per file. Negli artefatti molte illustrazioni sono già
caricate come file separati img/<chiave>.webp:
  - THE GAME (classico.html): 471 chiavi in img_nei_file.txt; nella riga `const IMG = {...}`
    quelle chiavi devono puntare a "img/<chiave>.webp", le altre restano dentro la pagina.
  - FLOW (anello.html): 182 chiavi in img_flow_nei_file.txt; quelle chiavi vanno TOLTE da
    `const IMGS = {...}` (il gioco, se manca la chiave, carica da solo img/<chiave>.webp).

Uso:  python3 strumenti/artefatto.py classico.html uscita.html
      python3 strumenti/artefatto.py anello.html uscita.html
Se carichi illustrazioni nuove come file dell'artefatto, aggiungi la chiave alla lista giusta
e pubblica anche img/<chiave>.webp.
"""
import re, sys, os, json
src, out = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
if 'anello' in os.path.basename(src):
    keys = set(open(os.path.join(here, 'img_flow_nei_file.txt')).read().split())
    i = s.index('const IMGS = '); j = s.index('};', i) + 1
    A = json.loads(s[i + len('const IMGS = '):j])
    s = s[:i] + 'const IMGS = ' + json.dumps({k: v for k, v in A.items() if k not in keys}) + s[j:]
else:
    keys = set(open(os.path.join(here, 'img_nei_file.txt')).read().split())
    i = s.index('const IMG = {'); j = s.index('};', i)
    blk = re.sub(r'"([\w-]+)":"data:image/webp;base64,[^"]+"',
                 lambda m: f'"{m.group(1)}":"img/{m.group(1)}.webp"' if m.group(1) in keys else m.group(0), s[i:j])
    s = s[:i] + blk + s[j:]
open(out, 'w', encoding='utf8').write(s)
print(out, os.path.getsize(out) // 1024, 'KB')
