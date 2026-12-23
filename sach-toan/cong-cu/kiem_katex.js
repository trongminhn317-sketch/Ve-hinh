// node kiem_katex.js <tệp json...>  : kiểm mọi công thức có vẽ được bằng KaTeX không
const path=require('path');const katex=require(process.env.KATEX||'katex');const fs=require('fs');
let n=0,loi=0;const M={'\\N':'\\mathbb N','\\Z':'\\mathbb Z','\\Q':'\\mathbb Q','\\R':'\\mathbb R','\\lcm':'\\operatorname{lcm}'};
const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
function xet(t,noi){if(!t)return;const r=/\$\$([\s\S]*?)\$\$|\$([^$]*?)\$/g;let m;while((m=r.exec(t))){n++;const d=m[1]!==undefined;try{katex.renderToString(un(d?m[1]:m[2]),{displayMode:d,throwOnError:true,strict:false,macros:{...M}})}catch(e){loi++;console.log(noi,'|',(d?m[1]:m[2]).slice(0,100),'|',e.message.slice(0,120))}}
const con=t.replace(r,'');if(con.includes('$')){loi++;console.log(noi,'| lẻ dấu $:',con.slice(Math.max(0,con.indexOf('$')-40),con.indexOf('$')+40))}
if(/\\[a-zA-Z]+/.test(con.replace(/<svg[\s\S]*?<\/svg>/g,''))){loi++;console.log(noi,'| lệnh TeX ngoài công thức:',con.match(/.{0,30}\\[a-zA-Z]+.{0,20}/)[0])}
if(/\*\*/.test(con)){loi++;console.log(noi,'| còn ** :',con.match(/.{0,30}\*\*.{0,20}/)[0])}}
for(const f of process.argv.slice(2)){const J=JSON.parse(fs.readFileSync(f,'utf8'));for(const g of J.dang||[]){xet(g.cach,g.ten+' cách làm');for(const b of [g.mau,...g.bai]){const n=b.ma||(g.ten+' mẫu');xet(b.de,n+' đề');xet(b.giai,n+' giải');xet(b.dap,n+' đáp')}}
for(const c of J.chuong||[]){c.khoi.forEach((k,i)=>{xet(k[1],f+' ch'+c.stt+' khối'+i);xet(k[2],f+' ch'+c.stt+' khối'+i+' '+k[1])});for(const b of c.bai){xet(b.de,b.ma+' đề');b.goi.forEach((g,i)=>xet(g,b.ma+' gợi '+i));xet(b.giai,b.ma+' giải');xet(b.dap,b.ma+' đáp')}}}
console.log('công thức:',n,'lỗi:',loi);
