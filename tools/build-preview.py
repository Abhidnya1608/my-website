# Builds a single self-contained preview.html (images/video inlined) for the side panel.
# Usage: VITE_PREVIEW=1 npx vite build && python3 tools/build-preview.py <out.html>
import re, glob, base64, io, os, sys
from PIL import Image
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
d = open('dist/index.html', encoding='utf-8').read()
js = open(glob.glob('dist/assets/*.js')[0], encoding='utf-8').read()
css = open(glob.glob('dist/assets/*.css')[0], encoding='utf-8').read()
uri = lambda m, b: 'data:%s;base64,%s' % (m, base64.b64encode(b).decode())
def img(path, w, png=False):
    im = Image.open(path); im.thumbnail((w, w * 2)); b = io.BytesIO()
    if png: im.save(b, 'PNG', optimize=True)
    else: im.convert('RGB').save(b, 'JPEG', quality=72)
    return uri('image/png' if png else 'image/jpeg', b.getvalue())
rep = {'media/atharva-logo.png': img('public/media/atharva-logo.png', 400, True),
       'media/techithon-logo.png': img('public/media/techithon-logo.png', 560, True),
       'media/hero-poster.jpg': img('public/media/hero-poster.jpg', 540),
       'media/hero.mp4': uri('video/mp4', open('public/media/hero.mp4', 'rb').read())}
for f in glob.glob('public/images/*.jpg'): rep['images/' + os.path.basename(f)] = img(f, 900)
for f in glob.glob('public/images/*.svg'): rep['images/' + os.path.basename(f)] = uri('image/svg+xml', open(f, 'rb').read())
for k, v in rep.items(): js = js.replace(k, v); css = css.replace(k, v)
d = re.sub(r'<script type="module"[^>]*></script>', '', d)
d = re.sub(r'<link rel="stylesheet" crossorigin[^>]*>', '', d)
d = d.replace('</title>', '</title>\n<meta name="claude:search" content="Landing page for TECHITHON 2027, a three-day student technology fest at Atharva University, Mumbai. Full-screen video hero with a large glowing Atharva University title, the TECHITHON 2027 headline and its tagline, and stats for 3 days, 5000+ visitors and 100+ projects, then sections about the university and the event, plus a Flagship Events page of seven event cards that open detail popups, and a Competitions page with seven category cards leading to 36 competition cards with details and registration popups, and a Schedule page with Day 1 to Day 3 tabs, category filter chips and a vertical timeline of placeholder items, plus attendee Register, Log in and Dashboard pages. Looks like a dark futuristic tech-fest website.">', 1)
d = d.replace('</head>', '<style>' + css + '</style></head>').replace('</body>', '<script type="module">' + js.replace('</script', '<\\/script') + '</script></body>')
open(sys.argv[1], 'w', encoding='utf-8').write(d)
