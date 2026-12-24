# Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
from pathlib import Path
import base64
root=Path(__file__).parent
s=(root/'flock.in').read_text()
assert s.count('@WASM@')==1
(root/'flock.html').write_text(s.replace('@WASM@',base64.b64encode((root/'flock.wasm').read_bytes()).decode()))
