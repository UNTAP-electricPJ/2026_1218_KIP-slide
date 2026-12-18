"""Generate a small semantic entry point with relative CSS/JS/assets.
Run: python3 _src/build.py (requires Node.js, no packages).
"""
from pathlib import Path
import html
import json
import re
import subprocess

HERE = Path(__file__).resolve().parent
# Evaluate only repository-owned slide declarations, never browser state.
script = "const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);console.log(JSON.stringify(c.SLIDES));"
slides = json.loads(subprocess.check_output(['node', '-e', script, str(HERE / 'slides.js')], text=True))
def plain(value):
    return html.unescape(re.sub(r'<[^>]+>', '', value))
sections = []
for i, slide in enumerate(slides):
    parts = [f'<section class="transcript" aria-label="{i + 1} / {len(slides)}">', f'<h1>{html.escape(slide["title"])}</h1>']
    if slide.get('note'):
        parts.append(f'<p>{html.escape(slide["note"])}</p>')
    order = {key: step + 1 for step, keys in enumerate(slide['steps']) for key in keys}
    nodes = sorted(slide['n'], key=lambda n: (order.get(n['k'], 0), n['type'] in ('ill', 'img', 'chart')))
    for n in nodes:
        text = plain(n.get('html', ''))
        if n['type'] == 'roll':
            text = str(n['d'])
        if n['type'] == 'logo':
            text = 'UNTAP'
        if n['type'] == 'ill':
            parts.append(f'<p data-key="{html.escape(n["k"])}"><img class="reading-illustration" src="_src/{html.escape(n["src"])}" alt=""></p>')
        if n['type'] == 'photo':
            parts.append(f'<p data-key="{html.escape(n["k"])}"><img class="reading-member" src="_src/{html.escape(n["src"])}" alt=""></p>')
        if n['type'] == 'chart':
            parts.append('<figure data-key="chart" data-chart aria-label="電力の需要と供給のグラフ"></figure>')
        if n['type'] == 'roll':
            text = '10' if n['k'] == 'd1' else ''
        if n['k'] == 'qr':
            parts.append('<p data-key="qr"><img src="_src/assets/qr.png" alt="UNTAP ウェブサイトのQRコード" width="220" height="220"></p>')
        if text:
            parts.append(f'<p data-key="{html.escape(n["k"])}">{html.escape(text)}</p>')
    parts.append('</section>')
    sections.append('\n'.join(parts))
source = (HERE / 'index.html').read_text()
source = source.replace('<!-- TRANSCRIPT -->', '\n'.join(sections))
source = re.sub(r'(href|src)="([^":]+\.(?:css|js))"', r'\1="_src/\2"', source)
(HERE.parent / 'index.html').write_text(source)
print(f'Built {len(slides)} slides with relative assets')
