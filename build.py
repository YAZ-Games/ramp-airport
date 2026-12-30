#!/usr/bin/env python3
"""Assembles the main game page (index.html) and game.js from parts/, and www/ for the iOS app (Capacitor's webDir):
the same index.html and the fonts, so the app and the web game are one build."""
import pathlib,subprocess,shutil
root=pathlib.Path(__file__).parent;p=root/'parts'
js=''.join((p/f).read_text() for f in ['a.js','sim.js','geo.js','heart.js','gift.js','shop.js','b.js','market.js','daily.js','net.js','room.js','c.js'])
(root/'game.js').write_text(js)
subprocess.run(['node','--check',str(root/'game.js')],check=True)  # a broken page must not get built
(root/'index.html').write_text((p/'head.html').read_text()+'<script>\n'+js+'</script>\n</body>\n</html>\n')
shutil.rmtree(root/'www',ignore_errors=True);(root/'www').mkdir()
shutil.copy(root/'index.html',root/'www');shutil.copytree(root/'fonts',root/'www'/'fonts')
