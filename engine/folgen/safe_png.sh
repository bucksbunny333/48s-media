# bash safe_png.sh out.png a.png b.png ... -> Sperrzonen rot über Standbilder, Montage
o=$1; shift; d=$(mktemp -d); fs=()
for f in "$@"; do n=$(basename $f); ffmpeg -nostdin -v error -y -i $f -vf "drawbox=x=0:y=0:w=1080:h=120:color=red@0.45:t=fill,drawbox=x=0:y=1540:w=1080:h=380:color=red@0.45:t=fill,drawbox=x=0:y=120:w=45:h=1420:color=red@0.45:t=fill,drawbox=x=1031:y=120:w=49:h=1420:color=red@0.45:t=fill,drawbox=x=308:y=128:w=452:h=85:color=red@0.45:t=fill,drawbox=x=885:y=955:w=146:h=585:color=red@0.45:t=fill" $d/$n; fs+=($d/$n); done
bash $(dirname $(readlink -f $0))/2026-11-20_0730/mont.sh $o "${fs[@]}"
