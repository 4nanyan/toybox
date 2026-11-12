"""Take a sentences level live: build with the catalog, copy the previous level page, link the step.

Usage (repo root): python3 golive.py <level> <step id> <folder> <previous folder>
e.g. python3 golive.py es-b1 es-b1 spanish/b1 spanish/a2
"""
import os, re, subprocess, sys

level, step, folder, prev = sys.argv[1:5]
subprocess.run(['python3', 'sentences/tools/build.py', level], check=True)

# Level page: the previous one with its names swapped
pa, pb = os.path.basename(prev), os.path.basename(folder)
page = open(os.path.join(prev, 'index.html'), encoding='utf-8').read()
up = lambda s: s.upper() if not s.startswith('topik') else 'TOPIK ' + s[5:]
page = page.replace(f'/{pa}/', f'/{pb}/').replace(up(pa), up(pb))
prev_step = re.search(r'data-step="([^"]+)"', page).group(1)
page = page.replace(f'data-step="{prev_step}"', f'data-step="{step}"')
os.makedirs(folder, exist_ok=True)
open(os.path.join(folder, 'index.html'), 'w', encoding='utf-8').write(page)

# Catalog: the step gets its link and parts instead of "coming soon"
p = 'shared/toybox.js'
s = open(p, encoding='utf-8').read()
# Any "coming soon" list (Japanese steps also list 'kanji', which the sentence levels practise inside the words)
old = re.compile(r"(?m)^          id: '" + re.escape(step) + r"',\n          soon: \[[^\]\n]*\],\n")
new = f"""          id: '{step}', href: '{folder}/',
          parts: makeParts('sentences/', '{level}', SENT_PARTS['{level}'].sizes, SENT_PARTS['{level}'].titles, SENT_PARTS['{level}'].goals),
"""
assert len(old.findall(s)) == 1, ('step entry not found', step)
open(p, 'w', encoding='utf-8').write(old.sub(lambda m: new, s))
print('live:', level, '->', folder, '(page from', prev + ')')
