// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
// Adapted from https://github.com/bboxy450/bboxy450-twin-tides examples/tides_model.rs
// Twin Tides • Keep origin and credit reuse • https://github.com/bboxy450/bboxy450-twin-tides/blob/main/ATTRIBUTION.md
// Adapted from https://github.com/bboxy450/lanternkit games/horde/examples/horde_model.rs
// Lanternkit • https://github.com/bboxy450/lanternkit/blob/main/ATTRIBUTION.md • Keep origin and credit reuse.
// Adapted from Lanternmarch 2 https://github.com/bboxy450/lanternmarch2
use bbt_yarn::model::corpus::export;
use std::path::Path;
macro_rules! flock {
 ($module:ident,$duplicate:expr)=>{
 bbt_yarn::protocol! {
 pub mod $module {
 state { seen: bool = false; closed: bool = false; twice: bool = false; }
 events { Submit; Complete; Reopen; }
 on Submit {
 case newjob when !seen => { set seen = true; preserve closed,twice; }
 case retry when seen && closed => {set twice = $duplicate; preserve seen,closed;}
 case existing when seen && !closed => {preserve seen,closed,twice; ignore Disabled;}
 }
 on Complete {
 case finish when seen && !closed => { set closed = true; preserve seen,twice; }
 case absent when !seen || closed => {preserve seen,closed,twice; ignore Disabled;}
 }
 on Reopen {
 case reopen when closed => { set closed = false; preserve seen,twice; }
 case pending when !closed => {preserve seen,closed,twice; ignore Disabled;}
 }
 #[invariant(id="FLOCK-001")]
 fn unique(){ !twice }
 }
 }
 };
}
flock!(Flock,false);
flock!(Duplicate,true);
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let out = std::env::args()
        .nth(1)
        .ok_or("usage: flock_model OUTPUT_DIRECTORY")?;
    let root = Path::new(&out);
    let mut manifest = String::new();
    for (model, expected) in [
        (Flock::model(), "pass"),
        (Duplicate::model(), "safety"),

    ] {
        export(model, expected, root, &mut manifest)?;
    }
    std::fs::write(root.join("manifest.tsv"), manifest)?;
    Ok(())
}
