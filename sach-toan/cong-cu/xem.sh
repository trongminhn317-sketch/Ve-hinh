#!/bin/bash
# xem.sh <ma> [trang đầu] [trang cuối] [số cột] [dpi]: ghép ảnh các trang PDF để soát bố cục
S=${KHO:-/tmp/claude-0/s/708173190244/scratchpad/out}; cd "$S" || exit 1
rm -f xem-*.png; pdftoppm -r ${5:-60} -f ${2:-1} -l ${3:-15} -png $1.pdf xem
python3 - "${4:-5}" <<'P'
from PIL import Image
import glob,sys
c=int(sys.argv[1]);f=sorted(glob.glob('xem-*.png'));a=[Image.open(x) for x in f];w,h=a[0].size
W=Image.new('RGB',(w*c,h*((len(a)+c-1)//c)),'white')
for i,m in enumerate(a): W.paste(m,((i%c)*w,(i//c)*h))
W.save('sheet.png');print(W.size,len(a))
P
