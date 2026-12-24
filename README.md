# Velvet Glitch

[Explore the graph](https://bboxy450.github.io/bboxy450-velvet-glitch/) · [Ghost Parade](https://bboxy450.github.io/bboxy450-velvet-glitch/#worlds) · [Pin & Pull](https://bboxy450.github.io/bboxy450-velvet-glitch/#language)

Ten connected essays, 24 linked research branches and four demonstrations. These are edited public research notes and synthetic experiments. No private logs, live product connections, analytics or participant study. A browser stores visited node names locally. Closing a demo stops its playback.

## Run

Use a static HTTP server from this directory. GitHub Pages serves main at the root. No framework, package install or backend. The checked-in cartridges run in the browser. Each also exports the servitor frame entry point for a small keyboard view. Hold keys 1–4 to select a case. Close the pane to dismiss.

## Verify

Use make verify with Node 22+ and Rust with wasm32-unknown-unknown installed. Run make test-formal for the bounded TLA+ check and broken control with Python 3, Java and a digest-checked download of TLC. The two Rust modules compile directly, with no Cargo dependencies. The model covers the toy parade only. See verification/coverage.toml. The separate Singularity Yarn reference is upstream, outside the exhibit.

Graph links use URL fragments. The essays are in research.json. The graph export is graph.json. Try saving a Ghost Parade recipe, then compare its prefixes with replay(slot, guard, steps) in engine.rs. Low bits count the pieces and bit 2 marks a stale head.

See [attribution](ATTRIBUTION.md) and [license](LICENSE).
