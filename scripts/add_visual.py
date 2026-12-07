"""Attach one AI-authored, offline HTML demonstration to an existing route."""
import argparse, json, os, re, tempfile
from pathlib import Path

p = argparse.ArgumentParser(description=__doc__)
p.add_argument('course', type=Path, help='course-data.js')
p.add_argument('station', help='route id')
p.add_argument('html', type=Path)
for key in ('observe','source','prompt'):
    p.add_argument('--'+key,required=True)
p.add_argument('--height',type=int,default=320,choices=range(160,901),metavar='160..900')
a = p.parse_args()
data = a.course.read_text(encoding='utf8')
html = a.html.read_text(encoding='utf8')
marker = '// rescue-speedrun: station visuals v1'
prefix = 'window.STATION_VISUALS = '
base, sep, tail = data.partition(marker)
if not re.fullmatch(r'[a-zA-Z0-9_-]+',a.station) or not re.search(r"""\b(?:id|id["'])\s*:\s*["']"""+re.escape(a.station)+r"""["']""",base):
    p.error('Use an existing literal route id, e.g. r2')
if not all(x.strip() for x in (html,a.observe,a.source,a.prompt)):
    p.error('Empty lesson field')
visuals = {}
if sep:
    tail = tail.strip()
    if not tail.startswith(prefix) or not tail.endswith(';'):
        p.error('Unexpected end of file, keep the generated section last')
    visuals = json.loads(tail[len(prefix):-1])
visuals[a.station] = dict(html=html,observe=a.observe,source=a.source,prompt=a.prompt,height=a.height)
out = base.rstrip()+'\n\n'+marker+'\n'+prefix+json.dumps(visuals,ensure_ascii=False,indent=2).replace('<',chr(92)+'u003c')+';\n'
with tempfile.NamedTemporaryFile('w',dir=a.course.parent,encoding='utf8',delete=False) as f:
    f.write(out)
os.chmod(f.name, a.course.stat().st_mode & 0o777)
os.replace(f.name,a.course)
print('Updated',a.station,'· available:',', '.join(visuals))
