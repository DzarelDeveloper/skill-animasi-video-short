# pakai: sheet.sh "detik,detik,..." kolom
rm -rf st; F=$(python3 -c "print(','.join(str(int(float(x)*30)) for x in '$1'.split(',')))"); node render.js st $F | grep -E "ERR|selesai"; ffmpeg -v error -y -pattern_type glob -i 'st/*.jpg' -vf "scale=300:-1,tile=$2x$3" -frames:v 1 sheet.jpg
