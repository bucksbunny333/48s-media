# bash build.sh dir  -> render + cues + sfx + mix -> dir/final.mp4
cd $1 && export NODE_PATH=$(npm root -g) && node render.js v.html 61 raw.mp4 30 >/dev/null && node cues.js v.html >/dev/null && python3 sfxk.py v.html.cues.json sfx.wav >/dev/null && bash vo_mix2.sh raw.mp4 sfx.wav final.mp4 61 && echo BUILD_OK $1
