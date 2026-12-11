"""Generează înregistrările vocii pentru evenimentele pisicii (T31).

Citește replicile din ../pisica-replici.ts și face câte un mp3 pentru fiecare,
cu vocea neurală ro-RO-AlinaNeural (blândă, puțin mai rară, pentru copii).
Fișierele generate intră în repo, deci jocul nu are nevoie de internet.

Rulare (o singură dată, sau după ce se schimbă replicile):
    python3 -m venv .venv-tts && .venv-tts/bin/pip install edge-tts
    .venv-tts/bin/python src/events/pisica-audio/genereaza.py          # doar replicile noi
    .venv-tts/bin/python src/events/pisica-audio/genereaza.py --toate  # le refacem pe toate
"""

import asyncio
import pathlib
import re
import sys

import edge_tts

VOICE = 'ro-RO-AlinaNeural'
RATE = '-12%'  # puțin mai rar, ca să înțeleagă copiii
PITCH = '+4Hz'  # puțin mai cald / mai blând

HERE = pathlib.Path(__file__).resolve().parent
SOURCE = HERE.parent / 'pisica-replici.ts'
LINE = re.compile(r"^\s*(\w+):\s*'(.+)',\s*$")


async def main() -> None:
    redo = '--toate' in sys.argv
    lines = [m.groups() for m in map(LINE.match, SOURCE.read_text(encoding='utf-8').splitlines()) if m]
    for key, text in lines:
        out = HERE / f'{key}.mp3'
        if out.exists() and not redo:
            continue
        await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(str(out))
        print(f'{key}.mp3  ←  {text}')
    print(f'Gata: {len(lines)} replici.')


asyncio.run(main())
