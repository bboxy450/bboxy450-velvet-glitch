// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
// Inspired by the Crab Taxi throw and Bucket Moon's distinct arrivals.
use std::f32::consts::TAU;
#[repr(C)]
#[derive(Default)]
struct Input {
    time: f64,
    w: f32,
    h: f32,
    x: f32,
    y: f32,
    down: u32,
    tap: u32,
}
#[link(wasm_import_module = "bboxy")]
extern "C" {
    fn look(p: *const f32, n: i32);
    fn input(p: *mut Input);
    fn camera(x: f32, y: f32, z: f32, yaw: f32, pitch: f32, d: f32, fov: f32);
    fn box_yaw(x: f32, y: f32, z: f32, w: f32, h: f32, d: f32, c: u32, glow: f32, yaw: f32);
    fn send(p: *const u8, n: i32, m: *const u8, l: i32) -> i32;
    fn recv(p: *const u8, n: i32, m: *mut u8, l: i32) -> i32;
}
const MILK: u32 = 0xfff9da;
const INK: u32 = 0x212053;
const RED: u32 = 0xff394b;
const GOLD: u32 = 0xffb715;
const TEAL: u32 = 0x00efa2;
const PINK: u32 = 0xff5494;
const COLORS: [u32; 4] = [RED, GOLD, 0xb688ff, PINK];
fn b(x: f32, y: f32, z: f32, w: f32, h: f32, d: f32, c: u32) {
    unsafe { box_yaw(x, y, z, w, h, d, c, 0., 0.) }
}
fn turtle(x: f32, y: f32, z: f32, s: f32, c: u32, t: f32) {
    for k in [-1., 1.] {
        for j in [-1., 1.] {
            b(
                x + k * s * 0.68,
                y,
                z + j * s * 0.48 + (t * 6.).sin() * 0.16 * k * s,
                s * 0.49,
                s * 0.21,
                s * 0.52,
                TEAL,
            );
        }
    }
    b(x, y + s * 0.13, z, s * 1.34, s * 0.65, s * 1.55, 0x006958);
    b(x, y + s * 0.49, z, s * 1.12, s * 0.39, s * 1.24, c);
    b(x, y + s * 0.72, z, s * 0.62, s * 0.09, s * 0.68, MILK);
    b(
        x,
        y + s * 0.23,
        z + s * 0.96,
        s * 1.04,
        s * 0.82,
        s * 0.84,
        TEAL,
    );
    for k in [-1., 1.] {
        b(
            x + k * s * 0.32,
            y + s * 0.42,
            z + s * 1.37,
            s * 0.14,
            s * 0.33,
            s * 0.1,
            INK,
        );
    }
}
fn palm(x: f32, z: f32, t: f32) {
    for i in 0..5 {
        let f = i as f32;
        b(
            x + 0.06 * f,
            0.46 + f * 0.32,
            z,
            0.37,
            0.34,
            0.38,
            if i % 2 == 0 { 0xb25838 } else { 0xd17a45 },
        );
    }
    for j in 0..6 {
        let a = j as f32 * TAU / 6. + t.sin() * 0.07;
        for i in 0..3 {
            let r = i as f32 * 0.31;
            b(
                x + 0.25 + a.cos() * (r + 0.18),
                2.16 - r * r,
                z + a.sin() * (r + 0.18),
                0.52 - r * 0.22,
                0.24,
                0.5 - r * 0.18,
                [0xb8fb40, 0x4ee14d, 0x05bb6a][i],
            );
        }
    }
}
fn island(i: usize, x: f32, z: f32, t: f32, visited: bool) {
    let c = COLORS[i];
    for (y, r, col) in [
        (-0.24, 1.26, 0x00acbd),
        (-0.14, 1.16, 0x80ffec),
        (-0.05, 1.08, MILK),
        (0.04, 1., 0xff9150),
        (0.24, 0.97, 0xffda80),
    ] {
        for (w, d) in [(5.6, 2.6), (4.9, 3.6), (3.6, 4.3)] {
            b(x, y, z, w * r, 0.17, d * r, col);
        }
    }
    let side = if i % 2 == 0 { -1. } else { 1. };
    palm(x + side * 1.96, z - 0.88, t);
    for k in 0..14 {
        let a = k as f32 * 2.4;
        b(
            x + a.cos() * 2.13,
            0.35,
            z + a.sin() * 1.52,
            0.24,
            0.04,
            0.13,
            if k % 3 == 0 { MILK } else { 0xfbb55e },
        );
    }
    for k in 0..3 {
        b(
            x - side * (1.91 + k as f32 * 0.23),
            0.52,
            z + 0.86,
            0.23,
            0.34 + (k % 2) as f32 * 0.43,
            0.27,
            c,
        );
    }
    let y = 1.18 + 0.12 * (t * 3. + i as f32).sin();
    match i {
        0 => {
            b(x, y, z, 2., 0.89, 1.35, RED);
            for k in [-1., 1.] {
                b(x + k * 0.48, y + 0.53, z + 0.43, 0.5, 0.72, 0.46, MILK);
                b(x + k * 0.48, y + 0.54, z + 0.68, 0.2, 0.4, 0.08, INK);
                b(x + k * 1.36, y + 0.25, z, 0.76, 0.67, 0.75, RED);
                for j in [-1., 1.] {
                    b(x + k * 1.36 + j * 0.25, y + 0.78, z, 0.27, 0.48, 0.69, RED);
                }
                for j in [-1., 0., 1.] {
                    b(
                        x + k * 1.02,
                        y - 0.51,
                        z + j * 0.62,
                        0.56,
                        0.36,
                        0.33,
                        0xd83432,
                    );
                }
            }
            b(x, y, z + 0.68, 0.44, 0.13, 0.1, INK);
        }
        1 => {
            for k in -3..=3 {
                b(x + k as f32 * 0.53, 0.48, z, 0.47, 0.24, 1.65, 0xb46237);
            }
            b(x, y + 0.54, z, 1.74, 1.33, 1.46, GOLD);
            b(x, y - 0.04, z, 2.2, 0.31, 1.87, 0xff7825);
            b(x, y - 0.28, z, 0.49, 0.52, 0.52, INK);
            b(x, y + 1.38, z, 0.44, 0.46, 0.46, RED);
            b(x - 0.49, y + 0.74, z + 0.74, 0.24, 0.57, 0.05, MILK);
        }
        2 => {
            let h = y + (t * 3.).sin().max(0.) * 0.44;
            turtle(x, 0.57, z + 0.39, 0.65, TEAL, t);
            for (a, w, col) in [
                (0., 2.3, 0xff4147),
                (0.33, 2., 0xff6b43),
                (0.66, 1.85, MILK),
                (0.99, 1.7, RED),
            ] {
                b(x, h + a, z, w, 0.34, w * 0.85, col);
            }
            for k in [-1., 1.] {
                b(x + k * 1.05, h + 0.23, z + 0.42, 0.18, 0.24, 1.62, INK);
            }
            b(x, h + 0.23, z + 1.22, 2.21, 0.2, 0.17, INK);
        }
        _ => {
            b(x, 1.25, z, 0.16, 1.96, 0.16, INK);
            for k in -3..=3 {
                let f = k as f32;
                b(
                    x + f * 0.47,
                    y + 0.95 - 0.068 * f * f,
                    z,
                    0.48,
                    0.42,
                    2.5 - 0.16 * f * f,
                    if k % 2 == 0 { PINK } else { MILK },
                );
            }
            turtle(x, 0.58, z + 0.79, 0.61, GOLD, t);
        }
    }
    if visited {
        b(x + side * 1.72, 0.55, z + 1., 0.42, 0.43, 0.42, GOLD);
    } else {
        let h = 2.98 + (t * 4.).sin() * 0.17;
        for k in 0..3 {
            b(
                x,
                h + k as f32 * 0.18,
                z,
                0.27 + k as f32 * 0.33,
                0.2,
                0.29,
                MILK,
            );
        }
    }
}
static mut TARGET: u8 = 4;
static mut SEEN: u8 = 0;
static mut AGE: f32 = 0.;
#[no_mangle]
pub unsafe extern "C" fn visited() -> u8 {
    SEEN
}
#[no_mangle]
pub unsafe extern "C" fn frame(dt: f32) {
    let mut a = Input::default();
    input(&mut a);
    let mut msg = 255;
    if recv(b"trip".as_ptr(), 4, &mut msg, 1) == 1 {
        if TARGET == 4 && msg < 4 {
            TARGET = msg;
            AGE = 0.;
        } else if TARGET < 4 && msg == 4 && AGE >= 1. {
            SEEN |= 1 << TARGET;
            TARGET = 4;
        }
    }
    if TARGET < 4 && AGE >= 1. {
        return;
    }
    let t = a.time as f32;
    let v = 14.8_f32.max(16.6 * a.h / a.w);
    let w = v * a.w / a.h;
    let pitch = 0.68_f32;
    camera(0., 0., 0., 0., pitch, v * 2.352315, 24.);
    let style = [
        720.,
        1.18,
        1.13,
        0.26,
        58.,
        0.13,
        0.0,
        10.,
        0.04,
        14.,
        0.008,
        0.,
        0xfff1ff as f32,
        0xb78fe5 as f32,
        1.62,
        0xffecc3 as f32,
        3.,
        -0.55,
        0.91,
        0.39,
        19.,
    ];
    look(style.as_ptr(), 84);
    let deep = v / pitch.sin();
    b(0., -0.47, 0., w * 1.5, 0.32, deep * 1.5, 0x00ccce);
    for i in 0..42 {
        let f = i as f32;
        b(
            0.,
            -0.3,
            (f / 42. - 0.5) * deep,
            w * 1.2,
            0.07,
            deep / 41.,
            [
                0x078ac3, 0x079ccd, 0x06aed1, 0x02c0cf, 0x08cdce, 0x13d7cb, 0x14cdcd,
            ][(i / 6).min(6)],
        );
    }
    for i in 0..160 {
        let f = i as f32;
        let x = ((f * 0.618034 + t * 0.008).fract() - 0.5) * w;
        let z = ((f * 0.3827 + f * f * 0.013).fract() - 0.5) * deep;
        b(
            x,
            -0.22,
            z,
            0.51 + 0.44 * (t * 2. + f).sin(),
            0.07,
            0.1,
            if i % 4 == 0 { 0xc5ffff } else { 0x56e6ee },
        );
    }
    let mut pos = (0., 0.);
    for i in 0..4 {
        let x = (if i % 2 == 0 { -0.25 * w } else { 0.25 * w }) * if i < 2 { 1.1 } else { 0.88 };
        let z = if i < 2 {
            -deep * 0.27 + 0.79
        } else {
            deep * 0.224 + 0.79
        };
        island(i, x, z, t, SEEN & (1 << i) != 0);
        if TARGET == i as u8 {
            pos = (x, z);
        }
        for j in 1..7 {
            let p = j as f32 / 9.;
            let s = if ((t * 5.) as usize) % 6 + 1 == j {
                0.22
            } else {
                0.11
            };
            b(
                x * p,
                0.12,
                z * p,
                s,
                s,
                s,
                if SEEN & (1 << i) != 0 {
                    COLORS[i]
                } else {
                    MILK
                },
            );
        }
        if SEEN & (1 << i) != 0 {
            let angle = i as f32 * 1.57 + t;
            turtle(
                angle.cos() * 1.85,
                0.04,
                angle.sin() * 1.69,
                0.46,
                COLORS[i],
                t,
            );
        }
    }
    let p = if TARGET < 4 { AGE } else { 0. };
    turtle(
        pos.0 * p,
        0.28 + 0.11 * (t * 4.).sin() + 3.9 * (p * 3.14159).sin(),
        pos.1 * p,
        1.,
        0x00a86a,
        t,
    );
    if SEEN == 15 {
        for j in 0..48 {
            let f = j as f32;
            let k = (t * 0.55 + f * 0.17).fract();
            b(
                f.sin() * 4. * k,
                0.2 + 10. * k * (1. - k),
                f.cos() * 4. * k,
                0.16,
                0.25,
                0.16,
                COLORS[j % 4],
            );
        }
    }
    if TARGET < 4 {
        AGE += dt * 1.32;
        if AGE >= 1. {
            send(b"trip".as_ptr(), 4, &raw const TARGET, 1);
        }
    }
}
