from pathlib import Path
src=Path('camiao/game.js').read_text()
i=src.rfind('Un.get("view")==="world"?')
assert i>0
Path('camiao/mirror-test.js').write_text(src[:i]+'ff();window.testAPI={K1,Rr,ha,y4,Qo,P0,THREE:o1};')
Path('camiao/mirror-test.html').write_text('<!doctype html><meta charset="utf-8"><style>html,body,#game{width:100%;height:100%;margin:0;overflow:hidden}canvas{display:block;width:100%;height:100%}</style><div id="game"></div><script type="module" src="mirror-test.js"></script>')
