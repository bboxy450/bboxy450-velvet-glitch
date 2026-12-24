// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
// Adapted from the bboxy450-singularity servitor kit's key/text ABI.
// https://github.com/bboxy450/bboxy450-singularity
#![no_std]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! { core::arch::wasm32::unreachable() }
#[link(wasm_import_module="bboxy")]
extern "C" {
    fn key(code:u32)->u32;
    fn text(x:f32,y:f32,s:*const u8,n:usize,size:f32,rgb:u32,alpha:f32);
}
fn label(y:f32,s:&str,c:u32) {unsafe {text(14.,y,s.as_ptr(),s.len(),16.,c,1.)}}

// Ghost Parade. Bits 0..1 count pieces, bit 2 marks a stale head.
// Each click computes the entire prefix independently. No clock or retained state.
#[cfg(ghost)]
#[no_mangle]
pub extern "C" fn replay(slot:u32, guard:u32, steps:u32)->u32 {
    let mut edition=0;
    let mut count=0;
    let mut stale=0;
    for pos in 0..steps.min(4) {
        let event=if slot==pos {3} else {pos-u32::from(pos>slot)};
        if event==0 {edition=1;count=0;stale=0;continue;}
        let from=u32::from(event!=3);
        let index=u32::from(event==2);
        if count==index && (guard==1 && from==edition || guard==0) {
            count+=1;
            if from!=edition {stale=4}
        }
    }
    count|stale
}
// Pin & Pull. Bits are outcomes in idle private/shared, active private/shared order.
#[cfg(rules)]
#[no_mangle]
pub extern "C" fn candidates(known:u32, values:u32)->u32 {
    let mut set=0;
    for (i,p) in [15u32,0,10,12,14,8].iter().enumerate() {
        if (p^values)&known==0 {set|=1<<i}
    }
    set
}
#[cfg(rules)]
#[no_mangle]
pub extern "C" fn next(known:u32, values:u32)->u32 {
    let mask=candidates(known,values);
    if mask.count_ones()<2 {return 4;}
    let (mut best,mut index)=(7,4);
    for i in 0..4 {
        if known&(1<<i)==0 {
            let yes=candidates(known|(1<<i),values|(1<<i)).count_ones();
            let score=yes.max(mask.count_ones()-yes);
            if score<best {best=score;index=i}
        }
    }
    index
}
#[no_mangle]
pub extern "C" fn frame(_:f32) {
    let n=unsafe{(0..4).find(|i|key(49+i)!=0).unwrap_or(1)};
    #[cfg(ghost)] {
        label(24.,"Ghost Parade / hold 1-4 to move the delivery",0xffedd8);
        label(60.,if replay(n,0,4)==6 {"Ghost head! Wrong edition."} else {"Current edition."},0xff655e);
        label(94.,"Guard on: current edition.",0x98efd9);
    }
    #[cfg(rules)] {
        label(24.,"Pin & Pull / hold 1-4 for a scene",0xffedd8);
        label(60.,["Idle, private","Idle, shared","Active, private","Active, shared"][n as usize],0xff655e);
        label(94.,match candidates(1<<n,1<<n).count_ones(){1=>"1 rule continues",3=>"3 rules continue",_=>"5 rules continue"},0x98efd9);
    }
}
