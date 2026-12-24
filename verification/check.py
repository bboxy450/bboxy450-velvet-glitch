# Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
from pathlib import Path
import tempfile, hashlib, subprocess, urllib.request
root = Path(__file__).resolve().parent
with tempfile.TemporaryDirectory() as d:
    work = Path(d)
    jar = work / "tlc.jar"
    urllib.request.urlretrieve("https://github.com/tlaplus/tlaplus/releases/download/v1.7.4/tla2tools.jar", jar)
    if hashlib.sha256(jar.read_bytes()).hexdigest() != "936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88":
        raise RuntimeError("Unexpected TLC artifact")
    for model,states,witness in [("Voyage",16,"count = 2"),("Parade",20,"stale = TRUE")]:
        (work/f"{model}.tla").write_bytes((root/f"{model}.tla").read_bytes())
        for guard in ["TRUE","FALSE"]:
            (work/f"{model}.cfg").write_text(f"SPECIFICATION Spec\nCONSTANT Guard = {guard}\nINVARIANT Correct\n")
            run = subprocess.run(["java","-cp",str(jar),"tlc2.TLC","-workers","1","-deadlock",model],cwd=d,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,timeout=60)
            if guard == "TRUE":
                ok = run.returncode == 0 and f"{states} distinct states" in run.stdout
            else:
                ok = run.returncode != 0 and "Invariant Correct is violated" in run.stdout and witness in run.stdout
            if not ok:
                raise RuntimeError(run.stdout[-1400:])
            print("PASS TLC",model,guard, states if guard=="TRUE" else witness)
