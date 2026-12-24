// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
// Two bits per call sign. Zero means unassigned. The other values select a roost.
#[no_mangle]
pub extern "C" fn route(plan: u32, kind: u32) -> u32 {
    if kind >= 3 || plan >= 64 {
        return 0;
    }
    (plan >> (2 * kind)) & 3
}
#[no_mangle]
pub extern "C" fn teach(plan: u32, kind: u32, dock: u32) -> u32 {
    if plan >= 64 || kind >= 3 || !(1..=3).contains(&dock) {
        return plan;
    }
    (plan & !(3 << (2 * kind))) | (dock << (2 * kind))
}
// Return zero for malformed jobs, four for a retry. History includes completed jobs.
#[no_mangle]
pub extern "C" fn dispatch(plan: u32, kind: u32, seen: u32) -> u32 {
    let dest = route(plan, kind);
    if dest == 0 {
        0
    } else if seen != 0 {
        4
    } else {
        dest
    }
}
