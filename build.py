#!/usr/bin/env python3
"""Assembles the main game page (index.html) and game.js from parts/."""
import pathlib
root=pathlib.Path(__file__).parent;p=root/'parts'
js=''.join((p/f).read_text() for f in ['a.js','sim.js','geo.js','b.js','c.js'])
(root/'game.js').write_text(js)
(root/'index.html').write_text((p/'head.html').read_text()+'<script>\n'+js+'</script>\n</body>\n</html>\n')
