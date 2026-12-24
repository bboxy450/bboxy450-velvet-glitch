# Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
.PHONY: all verify test-formal
all: ghost.wasm rules.wasm world.wasm flock.html
flock.html: flock.in flock.wasm pack.py
	python3 pack.py
flock.wasm: flock.rs
	rustc --edition=2021 --target wasm32-unknown-unknown --crate-type cdylib -C opt-level=s -C panic=abort -C strip=symbols $< -o $@
world.wasm: world.rs
	rustc --edition=2021 --target wasm32-unknown-unknown --crate-type=cdylib -C opt-level=s -C panic=abort -C strip=symbols $< -o $@
%.wasm: engine.rs
	rustc --edition=2021 --target wasm32-unknown-unknown --crate-type=cdylib --cfg $* -C opt-level=s -C panic=abort -C strip=symbols $< -o $@
verify: all
	node --check app.js
	node --check art.js
	node --check branches.js
	node check.mjs
	node voyage.mjs
	node flock-test.mjs
test-formal: verify
	python3 verification/check.py
	python3 verification/yarn.py
