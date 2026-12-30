(()=>{var Zi=function(i,t){let s=i,r=Cs[t],a=null,o=0,l=null,c=[],u={},f=function(h,v){o=s*4+17,a=(function(E){let b=new Array(E);for(let A=0;A<E;A+=1){b[A]=new Array(E);for(let N=0;N<E;N+=1)b[A][N]=null}return b})(o),d(0,0),d(o-7,0),d(0,o-7),S(),x(),_(h,v),s>=7&&g(h),l==null&&(l=R(s,r,c)),T(l,v)},d=function(h,v){for(let E=-1;E<=7;E+=1)if(!(h+E<=-1||o<=h+E))for(let b=-1;b<=7;b+=1)v+b<=-1||o<=v+b||(0<=E&&E<=6&&(b==0||b==6)||0<=b&&b<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=b&&b<=4?a[h+E][v+b]=!0:a[h+E][v+b]=!1)},p=function(){let h=0,v=0;for(let E=0;E<8;E+=1){f(!0,E);let b=ui.getLostPoint(u);(E==0||h>b)&&(h=b,v=E)}return v},x=function(){for(let h=8;h<o-8;h+=1)a[h][6]==null&&(a[h][6]=h%2==0);for(let h=8;h<o-8;h+=1)a[6][h]==null&&(a[6][h]=h%2==0)},S=function(){let h=ui.getPatternPosition(s);for(let v=0;v<h.length;v+=1)for(let E=0;E<h.length;E+=1){let b=h[v],A=h[E];if(a[b][A]==null)for(let N=-2;N<=2;N+=1)for(let I=-2;I<=2;I+=1)N==-2||N==2||I==-2||I==2||N==0&&I==0?a[b+N][A+I]=!0:a[b+N][A+I]=!1}},g=function(h){let v=ui.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let b=!h&&(v>>E&1)==1;a[Math.floor(E/3)][E%3+o-8-3]=b}for(let E=0;E<18;E+=1){let b=!h&&(v>>E&1)==1;a[E%3+o-8-3][Math.floor(E/3)]=b}},_=function(h,v){let E=r<<3|v,b=ui.getBCHTypeInfo(E);for(let A=0;A<15;A+=1){let N=!h&&(b>>A&1)==1;A<6?a[A][8]=N:A<8?a[A+1][8]=N:a[o-15+A][8]=N}for(let A=0;A<15;A+=1){let N=!h&&(b>>A&1)==1;A<8?a[8][o-A-1]=N:A<9?a[8][15-A-1+1]=N:a[8][15-A-1]=N}a[o-8][8]=!h},T=function(h,v){let E=-1,b=o-1,A=7,N=0,I=ui.getMaskFunction(v);for(let U=o-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let V=0;V<2;V+=1)if(a[b][U-V]==null){let j=!1;N<h.length&&(j=(h[N]>>>A&1)==1),I(b,U-V)&&(j=!j),a[b][U-V]=j,A-=1,A==-1&&(N+=1,A=7)}if(b+=E,b<0||o<=b){b-=E,E=-E;break}}},F=function(h,v){let E=0,b=0,A=0,N=new Array(v.length),I=new Array(v.length);for(let O=0;O<v.length;O+=1){let J=v[O].dataCount,et=v[O].totalCount-J;b=Math.max(b,J),A=Math.max(A,et),N[O]=new Array(J);for(let Dt=0;Dt<N[O].length;Dt+=1)N[O][Dt]=255&h.getBuffer()[Dt+E];E+=J;let ot=ui.getErrorCorrectPolynomial(et),gt=Ps(N[O],ot.getLength()-1).mod(ot);I[O]=new Array(ot.getLength()-1);for(let Dt=0;Dt<I[O].length;Dt+=1){let it=Dt+gt.getLength()-I[O].length;I[O][Dt]=it>=0?gt.getAt(it):0}}let U=0;for(let O=0;O<v.length;O+=1)U+=v[O].totalCount;let V=new Array(U),j=0;for(let O=0;O<b;O+=1)for(let J=0;J<v.length;J+=1)O<N[J].length&&(V[j]=N[J][O],j+=1);for(let O=0;O<A;O+=1)for(let J=0;J<v.length;J+=1)O<I[J].length&&(V[j]=I[J][O],j+=1);return V},R=function(h,v,E){let b=Oc.getRSBlocks(h,v),A=Bc();for(let I=0;I<E.length;I+=1){let U=E[I];A.put(U.getMode(),4),A.put(U.getLength(),ui.getLengthInBits(U.getMode(),h)),U.write(A)}let N=0;for(let I=0;I<b.length;I+=1)N+=b[I].dataCount;if(A.getLengthInBits()>N*8)throw"code length overflow. ("+A.getLengthInBits()+">"+N*8+")";for(A.getLengthInBits()+4<=N*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=N*8||(A.put(236,8),A.getLengthInBits()>=N*8));)A.put(17,8);return F(A,b)};u.addData=function(h,v){v=v||"Byte";let E=null;switch(v){case"Numeric":E=md(h);break;case"Alphanumeric":E=gd(h);break;case"Byte":E=_d(h);break;case"Kanji":E=xd(h);break;default:throw"mode:"+v}c.push(E),l=null},u.isDark=function(h,v){if(h<0||o<=h||v<0||o<=v)throw h+","+v;return a[h][v]},u.getModuleCount=function(){return o},u.make=function(){if(s<1){let h=1;for(;h<40;h++){let v=Oc.getRSBlocks(h,r),E=Bc();for(let A=0;A<c.length;A++){let N=c[A];E.put(N.getMode(),4),E.put(N.getLength(),ui.getLengthInBits(N.getMode(),h)),N.write(E)}let b=0;for(let A=0;A<v.length;A++)b+=v[A].dataCount;if(E.getLengthInBits()<=b*8)break}s=h}f(!1,p())},u.createTableTag=function(h,v){h=h||2,v=typeof v>"u"?h*4:v;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+v+"px;",E+='">',E+="<tbody>";for(let b=0;b<u.getModuleCount();b+=1){E+="<tr>";for(let A=0;A<u.getModuleCount();A+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+h+"px;",E+=" height: "+h+"px;",E+=" background-color: ",E+=u.isDark(b,A)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},u.createSvgTag=function(h,v,E,b){let A={};typeof arguments[0]=="object"&&(A=arguments[0],h=A.cellSize,v=A.margin,E=A.alt,b=A.title),h=h||2,v=typeof v>"u"?h*4:v,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let N=u.getModuleCount()*h+v*2,I,U,V,j,O="",J;for(J="l"+h+",0 0,"+h+" -"+h+",0 0,-"+h+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=A.scalable?"":' width="'+N+'px" height="'+N+'px"',O+=' viewBox="0 0 '+N+" "+N+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=b.text||E.text?' role="img" aria-labelledby="'+C([b.id,E.id].join(" ").trim())+'"':"",O+=">",O+=b.text?'<title id="'+C(b.id)+'">'+C(b.text)+"</title>":"",O+=E.text?'<description id="'+C(E.id)+'">'+C(E.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',V=0;V<u.getModuleCount();V+=1)for(j=V*h+v,I=0;I<u.getModuleCount();I+=1)u.isDark(V,I)&&(U=I*h+v,O+="M"+U+","+j+J);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},u.createDataURL=function(h,v){h=h||2,v=typeof v>"u"?h*4:v;let E=u.getModuleCount()*h+v*2,b=v,A=E-v;return Sd(E,E,function(N,I){if(b<=N&&N<A&&b<=I&&I<A){let U=Math.floor((N-b)/h),V=Math.floor((I-b)/h);return u.isDark(V,U)?0:1}else return 1})},u.createImgTag=function(h,v,E){h=h||2,v=typeof v>"u"?h*4:v;let b=u.getModuleCount()*h+v*2,A="";return A+="<img",A+=' src="',A+=u.createDataURL(h,v),A+='"',A+=' width="',A+=b,A+='"',A+=' height="',A+=b,A+='"',E&&(A+=' alt="',A+=C(E),A+='"'),A+="/>",A};let C=function(h){let v="";for(let E=0;E<h.length;E+=1){let b=h.charAt(E);switch(b){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=b;break}}return v},w=function(h){h=typeof h>"u"?2:h;let E=u.getModuleCount()*1+h*2,b=h,A=E-h,N,I,U,V,j,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},J={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},et="";for(N=0;N<E;N+=2){for(U=Math.floor((N-b)/1),V=Math.floor((N+1-b)/1),I=0;I<E;I+=1)j="\u2588",b<=I&&I<A&&b<=N&&N<A&&u.isDark(U,Math.floor((I-b)/1))&&(j=" "),b<=I&&I<A&&b<=N+1&&N+1<A&&u.isDark(V,Math.floor((I-b)/1))?j+=" ":j+="\u2588",et+=h<1&&N+1>=A?J[j]:O[j];et+=`
`}return E%2&&h>0?et.substring(0,et.length-E-1)+Array(E+1).join("\u2580"):et.substring(0,et.length-1)};return u.createASCII=function(h,v){if(h=h||1,h<2)return w(v);h-=1,v=typeof v>"u"?h*2:v;let E=u.getModuleCount()*h+v*2,b=v,A=E-v,N,I,U,V,j=Array(h+1).join("\u2588\u2588"),O=Array(h+1).join("  "),J="",et="";for(N=0;N<E;N+=1){for(U=Math.floor((N-b)/h),et="",I=0;I<E;I+=1)V=1,b<=I&&I<A&&b<=N&&N<A&&u.isDark(U,Math.floor((I-b)/h))&&(V=0),et+=V?j:O;for(U=0;U<h;U+=1)J+=et+`
`}return J.substring(0,J.length-1)},u.renderTo2dContext=function(h,v){v=v||2;let E=u.getModuleCount();for(let b=0;b<E;b++)for(let A=0;A<E;A++)h.fillStyle=u.isDark(b,A)?"black":"white",h.fillRect(A*v,b*v,v,v)},u};Zi.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Zi.createStringToBytes=function(i,t){let e=(function(){let s=yd(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),f=r(),d=String.fromCharCode(l<<8|c),p=u<<8|f;o[d]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var $e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Cs={L:1,M:0,Q:3,H:2},ci={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ui=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case ci.PATTERN000:return function(o,l){return(o+l)%2==0};case ci.PATTERN001:return function(o,l){return o%2==0};case ci.PATTERN010:return function(o,l){return l%3==0};case ci.PATTERN011:return function(o,l){return(o+l)%3==0};case ci.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ci.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ci.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ci.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Ps([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Ps([1,hi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case $e.MODE_NUMBER:return 10;case $e.MODE_ALPHA_NUM:return 9;case $e.MODE_8BIT_BYTE:return 8;case $e.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case $e.MODE_NUMBER:return 12;case $e.MODE_ALPHA_NUM:return 11;case $e.MODE_8BIT_BYTE:return 16;case $e.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case $e.MODE_NUMBER:return 14;case $e.MODE_ALPHA_NUM:return 13;case $e.MODE_8BIT_BYTE:return 16;case $e.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let d=0;d<o;d+=1){let p=0,x=a.isDark(f,d);for(let S=-1;S<=1;S+=1)if(!(f+S<0||o<=f+S))for(let g=-1;g<=1;g+=1)d+g<0||o<=d+g||S==0&&g==0||x==a.isDark(f+S,d+g)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let d=0;d<o-1;d+=1){let p=0;a.isDark(f,d)&&(p+=1),a.isDark(f+1,d)&&(p+=1),a.isDark(f,d+1)&&(p+=1),a.isDark(f+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let d=0;d<o-6;d+=1)a.isDark(f,d)&&!a.isDark(f,d+1)&&a.isDark(f,d+2)&&a.isDark(f,d+3)&&a.isDark(f,d+4)&&!a.isDark(f,d+5)&&a.isDark(f,d+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,f)&&!a.isDark(d+1,f)&&a.isDark(d+2,f)&&a.isDark(d+3,f)&&a.isDark(d+4,f)&&!a.isDark(d+5,f)&&a.isDark(d+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let d=0;d<o;d+=1)a.isDark(d,f)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},s})(),hi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Ps=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=hi.gexp(hi.glog(n.getAt(a))+hi.glog(s.getAt(o)));return Ps(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=hi.glog(n.getAt(0))-hi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=hi.gexp(hi.glog(s.getAt(o))+r);return Ps(a,0).mod(s)},n},Oc=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Cs.L:return i[(s-1)*4+0];case Cs.M:return i[(s-1)*4+1];case Cs.Q:return i[(s-1)*4+2];case Cs.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],f=a[c*3+1],d=a[c*3+2];for(let p=0;p<u;p+=1)l.push(t(f,d))}return l},e})(),Bc=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},md=function(i){let t=$e.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},gd=function(i){let t=$e.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},_d=function(i){let t=$e.MODE_8BIT_BYTE,e=i,n=Zi.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},xd=function(i){let t=$e.MODE_KANJI,e=i,n=Zi.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},zc=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},vd=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},yd=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Md=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,u,f){s[u*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,f=o(u);c.writeByte(u);let d=0;for(;f.length-d>255;)c.writeByte(255),c.writeBytes(f,d,255),d+=255;c.writeByte(f.length-d),c.writeBytes(f,d,f.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,f=0,d=0,p={};return p.write=function(x,S){if(x>>>S)throw"length over";for(;f+S>=8;)u.writeByte(255&(x<<f|d)),S-=8-f,x>>>=8-f,d=0,f=0;d=x<<f|d,f=f+S},p.flush=function(){f>0&&u.writeByte(d)},p},o=function(c){let u=1<<c,f=(1<<c)+1,d=c+1,p=l();for(let T=0;T<u;T+=1)p.add(String.fromCharCode(T));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(f));let x=zc(),S=a(x);S.write(u,d);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let T=String.fromCharCode(s[g]);g+=1,p.contains(_+T)?_=_+T:(S.write(p.indexOf(_),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(_+T)),_=T)}return S.write(p.indexOf(_),d),S.write(f,d),S.flush(),x.toByteArray()},l=function(){let c={},u=0,f={};return f.add=function(d){if(f.contains(d))throw"dup key:"+d;c[d]=u,u+=1},f.size=function(){return u},f.indexOf=function(d){return c[d]},f.contains=function(d){return typeof c[d]<"u"},f};return r},Sd=function(i,t,e){let n=Md(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=zc();n.write(s);let r=vd(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},kc=Zi,d_=Zi.stringToBytes;var Li=[{sala:4,titolo:"Arachne: Skyline",genere:"Action",durata:"2h 11",img:"arachne",file:"09_sala4_action_arachne_skyline",fuoco:.42,trama:"Una citt\xE0 intera trattiene il fiato: sopra i tetti, qualcuno ha appena deciso di non scendere pi\xF9.",orari:[["16:00",34],["18:45",19],["21:15",27]]},{sala:1,titolo:"Orizzonte Zero",genere:"Sci-Fi",durata:"2h 28",img:"orizzonte",file:"10_sala1_scifi_orizzonte_zero",fuoco:.62,trama:"L\u2019ultimo segnale della spedizione arriva da un ghiacciaio che non compare su nessuna mappa.",orari:[["17:30",62],["20:45",31]]},{sala:2,titolo:"Ombra sul Molo",genere:"Thriller",durata:"1h 52",img:"molo",file:"11_sala2_thriller_ombra_sul_molo",fuoco:.5,trama:"Il faro si riaccende dopo vent\u2019anni. Chi aspetta sulla banchina sa gi\xE0 il perch\xE9.",orari:[["18:15",44],["21:00",52]]},{sala:3,titolo:"L\u2019Ultima Estate a Lisbona",genere:"Dramma",durata:"2h 04",img:"lisbona",file:"12_sala3_dramma_lisbona",fuoco:.5,trama:"Un balcone sull\u2019Alfama, un biglietto di sola andata e tre settimane per cambiare idea.",orari:[["19:00",22],["21:30",14]]},{sala:5,titolo:"Il Volo della Lanterna",genere:"Animazione",durata:"1h 36",img:"lanterna",file:"13_sala5_animazione_volo_lanterna",fuoco:.42,trama:"Una capitana di dieci anni, una volpe dorata e un\u2019isola che si sposta ogni notte.",orari:[["15:30",38],["17:45",21],["20:00",33]]}],Hc=["Tutti","Action","Sci-Fi","Thriller","Dramma","Animazione"],Cr=[{id:"popcorn",nome:"Popcorn artigianali",nota:"Mais soffiato al momento, burro salato",prezzo:6},{id:"drink",nome:"Drink",nota:"Bibita alla spina o acqua",prezzo:4.5},{id:"coppia",nome:"Menu Coppia",nota:"Popcorn grande e due drink",prezzo:16}],Zn=i=>Li.find(t=>t.sala===i),di=i=>i.toFixed(2).replace(".",",")+" \u20AC";var Gc=[-.62,.42,.66],Is={rise:.3,armW:.12},en=[{...Is,id:1,tag:"IMAX",box:[-8.5,8.5,-15,-1],yaw:0,prezzo:13.5,file:6,posti:14,passo:.74,d0:5.5,pitch:1.28,dc:-9,rise:.34,schermo:{d:.8,w:13.5,h:5.6,y:-.92,bow:1.25},velluto:"#5a1422",pannello:"#4a1420",palco:!0,accento:[1,1]},{...Is,id:2,tag:"ATMOS",box:[-25,-10.5,-15,-2.5],yaw:0,prezzo:11.5,file:7,posti:10,passo:.8,d0:4.35,pitch:1.1,dc:-20,schermo:{d:.8,w:11.2,h:4.7,y:-.72,bow:.5},velluto:"#13233d",pannello:"#122a55",accento:[1,0]},{...Is,id:3,tag:"VIP",box:[10.5,25,-15,-2.5],yaw:0,prezzo:18,file:4,posti:8,passo:.74,d0:4.7,pitch:1.95,dc:-16,rise:.34,vip:!0,schermo:{d:.8,w:10.8,h:4.5,y:-.12,bow:.7},velluto:"#9c5628",pannello:"#7a4622",accento:[0,1]},{...Is,id:4,tag:"4K LASER",box:[-25,-11,1.5,13],yaw:Math.PI/2,prezzo:10.5,file:6,posti:8,passo:.82,d0:5.2,pitch:1.4,schermo:{d:.8,w:9.4,h:4.1,y:-.3,bow:0},velluto:"#8f1927",pannello:"#8a1622",accento:[1,0]},{...Is,id:5,tag:"FAMILY",box:[11,25,1.5,13],yaw:-Math.PI/2,prezzo:8.5,file:6,posti:8,passo:.82,d0:5.2,pitch:1.4,schermo:{d:.8,w:9.4,h:4.1,y:-.3,bow:0},velluto:"#1b5e63",pannello:"#14585c",accento:[0,1]}];for(let i of en){let[t,e,n,s]=i.box,r=i.yaw!==0;i.W=r?s-n:e-t,i.D=r?e-t:s-n,i.fondo=-(i.file-1)*i.rise,i.origine=r?i.yaw>0?[t,0,(n+s)/2]:[e,0,(n+s)/2]:[(t+e)/2,0,n],i.nome="Sala 0"+i.id,i.porte=[-1,1].map(a=>a*(i.W/2-1.7))}var fi=(i,t,e,n)=>{let s=Math.cos(i.yaw),r=Math.sin(i.yaw);return[i.origine[0]+t*s+n*r,e,i.origine[2]-t*r+n*s]};var Yo="ABCDEFGHIJ",Xo=(i,t)=>i.d0+t*i.pitch;function Ls(i,t,e,n=0){let s=Xo(i,t)-n;if(i.dc===void 0)return[e,s,0];let r=Xo(i,t)-i.dc,a=e/r,o=r-n;return[o*Math.sin(a),i.dc+o*Math.cos(a),a]}var Ir=2.24,bd=(i,t)=>i.vip?(Math.floor(t/2)-1.5)*Ir+(t%2?.5:-.5)*i.passo:(t-(i.posti-1)/2)*i.passo;function Wc(i){let t=[];for(let e=0;e<i.file;e++)for(let n=0;n<i.posti;n++){let[s,r,a]=Ls(i,e,bd(i,n));t.push({i:t.length,r:e,n:n+1,fila:Yo[e],s,d:r,y:i.fondo+e*i.rise,yaw:a})}return t}function Xc(i){let t=[];for(let e=0;e<i.file;e++){let n=i.vip?[0,1,2,3].flatMap(s=>[-1,1].map(r=>({u:(s-1.5)*Ir+r*(i.passo+.075),capo:s===0&&r<0||s===3&&r>0?r:0}))):Array.from({length:i.posti+1},(s,r)=>({u:(r-i.posti/2)*i.passo,capo:r===0?-1:r===i.posti?1:0}));for(let{u:s,capo:r}of n){let[a,o,l]=Ls(i,e,s);t.push({s:a,d:o,y:i.fondo+e*i.rise,yaw:l,capo:r})}}return t}function qc(i){let t=[];if(!i.vip)return t;for(let e=0;e<i.file;e++)for(let n of[-1,0,1]){let[s,r,a]=Ls(i,e,n*Ir);t.push({s,d:r,y:i.fondo+e*i.rise,yaw:a})}return t}function pi(i,t,e){let n=Xo(i,t-1)+.52;if(i.dc===void 0)return n;let s=n-i.dc;return i.dc+Math.sqrt(Math.max(s*s-e*e,0))}var $o=i=>i.vip?1.5*Ir+i.passo+.15:i.posti/2*i.passo+i.armW/2;var Pr=(i,t)=>{let e=pi(i,1,i.W/2)-.3,n=pi(i,i.file-1,i.W/2)+.3;return i.fondo+1.35+(0-i.fondo)*Math.min(Math.max((t-e)/(n-e),0),1)},Ds=(i,t)=>i.schermo.d+i.schermo.bow*(t/(i.schermo.w/2))**2;function Lr(i,t){let n=i.D-.9,s=Math.round((n-3.5)/1.65),r=(n-3.5)/s,a=[];for(let o=0;o<s;o++)a.push({a:3.5+o*r,b:3.5+(o+1)*r,tipo:i.vip||o%2===0?"doghe":i.accento[t<0?0:1]?"colore":"scuro"});return a}function Yc(i){let t=[],e=[];for(let s of[-1,1])Lr(i,s).forEach((r,a)=>{r.tipo==="doghe"&&(!i.vip||a%2===0)&&t.push({lato:s,d:r.a+(r.b-r.a)*(i.vip?.02:.34),y0:Pr(i,r.a)+.25,y1:5.45-.35}),r.tipo==="colore"&&e.push({lato:s,d:(r.a+r.b)/2,y:Pr(i,r.b)+1.25})}),e.push({lato:s,d:i.D-.45,y:2.1});let n=[];for(let s=1;s<i.file;s++)for(let r of[-1,1]){let a=$o(i)+.12,o=i.W/2-.12;n.push({k:s,lato:r,s0:a,s1:o,y:i.fondo+s*i.rise})}return{strisce:t,applique:e,passi:n}}var Vc={x:[-26,26],z:[-16,14]},qo=[...en.map(i=>({r:i.box,t:"sala"})),{r:[-8.5,8.5,2.6,13.6],t:"foyer"},{r:[-7.5,7.5,13.6,14],t:"foyer"},{r:[-1.5,1.5,.4,2.6],t:"foyer"},...[-1,1].flatMap(i=>{let t=(e,n,s,r,a)=>({r:i<0?[e,n,s,r]:[-n,-e,s,r],t:a});return[t(-10.1,-8.9,-15,-1,"foyer"),t(-14.6,-8.9,-2.1,1.1,"foyer"),t(-8.9,-6,-.6,2.6,"foyer"),t(-10.6,-8.5,1.1,5.2,"foyer"),t(-10.6,-8.5,10,12.9,"foyer"),t(-10.6,-8.9,1.1,2.6,"foyer"),t(-7.6,0,-.6,.4,"vestibolo"),t(-5.6,-1.9,.8,2.2,"servizio"),t(-10.3,-8.9,5.5,7.4,"servizio"),t(-10.3,-8.9,7.8,9.7,"servizio"),t(-25,-19.9,-2.1,1.1,"servizio"),t(-19.5,-17.6,-2.1,1.1,"servizio"),t(-17.2,-15,-2.1,-.7,"servizio"),t(-17.2,-15,-.3,1.1,"servizio"),t(-15,-14.6,-1.6,-.9,"servizio"),t(-15,-14.6,0,.7,"servizio")]})];for(let i of en)for(let t of i.porte){let e=fi(i,t-.82,0,i.D-.001),n=fi(i,t+.82,0,i.D+.4),s=r=>[Math.min(e[r],n[r]),Math.max(e[r],n[r])];qo.push({r:[...s(0),...s(2)],t:"porta"})}var $c=[-1,1].map(i=>({a:[i*8.75,-.75],b:[i*5.95,2.42],sp:.4}));function Zc(){let i=new Set(Vc.x),t=new Set(Vc.z);for(let{r:a}of qo)i.add(a[0]),i.add(a[1]),t.add(a[2]),t.add(a[3]);let e=a=>[...a].sort((o,l)=>o-l).filter((o,l,c)=>!l||o-c[l-1]>.001),n=e(i),s=e(t);return{xs:n,zs:s,t:(a,o)=>{if(a<0||o<0||a>=n.length-1||o>=s.length-1)return"fuori";let l=(n[a]+n[a+1])/2,c=(s[o]+s[o+1])/2,u=null;for(let f of qo)l>f.r[0]&&l<f.r[1]&&c>f.r[2]&&c<f.r[3]&&(u=f.t);return u}}}var wu=0,Rl=1,Au=2;var ki=1,Ru=2,vs=3,Vn=0,an=1,Fe=2,Hi=0,ys=1,wi=2,Cl=3,Pl=4,Cu=5;var Vi=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Il=204,Ll=205,Bu=206,zu=207,ku=208,Hu=209,Vu=210,Gu=211,Wu=212,Xu=213,qu=214,oa=0,la=1,ca=2,hs=3,ua=4,ha=5,da=6,fa=7,Dl=0,Yu=1,$u=2,Gn=0,Nl=1,Ul=2,Fl=3,lr=4,Ol=5,Bl=6,zl=7;var kl=300,si=301,Ai=302,cr=303,ur=304,pa=1e3,On=1001,ma=1002,Te=1003,Oa=1004;var Hl=1005;var Ve=1006,Zu=1007;var ri=1008;var on=1009,Vl=1010,Gl=1011,Ms=1012,Ba=1013,Dn=1014,mn=1015,gn=1016,za=1017,ka=1018,Gi=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,_n=1023,zn=1026,Wn=1027,Ha=1028,Va=1029,Ri=1030,Ga=1031;var Wa=1033,hr=33776,dr=33777,fr=33778,pr=33779,Xa=35840,qa=35841,Ya=35842,$a=35843,Za=36196,Ja=37492,Ka=37496,Qa=37488,ja=37489,mr=37490,to=37491,eo=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,uo=37817,ho=37818,fo=37819,po=37820,mo=37821,go=36492,_o=36494,xo=36495,vo=36283,yo=36284,gr=36285,Mo=36286;var ks=2300,ga=2301,ra=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var Ju=3200;var So=0,Ku=1,ai="",He="srgb",Hs="srgb-linear",Vs="linear",_e="srgb";var aa=7680;var Qu=519,ju=512,th=513,eh=514,$l=515,nh=516,ih=517,Zl=518,Jl=519,sh=35044,Kl=35048;var Ql="300 es",vn=2e3,ds=2001;function Ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Td.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=Gs("canvas");return i.style.display="block",i}var Jc={},fs=null;function jl(...i){let t="THREE."+i.shift();fs?fs("log",t,...i):console.log(t,...i)}function ah(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=ah(i);let t="THREE."+i.shift();if(fs)fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=ah(i);let t="THREE."+i.shift();if(fs)fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bn(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,$t(...i))}function oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lh={[oa]:oa,[ca]:da,[ua]:ua,[hs]:ha,[la]:la,[da]:ca,[fa]:fa,[ha]:hs},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,_a=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function Ko(i,t,e){return(1-e)*i+e*t}function bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(f!==S||l!==d||c!==p||u!==x){let g=l*d+c*p+u*x+f*S;g<0&&(d=-d,p=-p,x=-x,S=-S,g=-g);let _=1-o;if(g<.9995){let T=Math.acos(g),F=Math.sin(T);_=Math.sin(_*T)/F,o=Math.sin(o*T)/F,l=l*_+d*o,c=c*_+p*o,u=u*_+x*o,f=f*_+S*o}else{l=l*_+d*o,c=c*_+p*o,u=u*_+x*o,f=f*_+S*o;let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*d,t[e+1]=l*x+u*d+c*f-o*p,t[e+2]=c*x+u*p+o*d-l*f,t[e+3]=u*x-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new W,Kc=new Re,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],S=s[0],g=s[3],_=s[6],T=s[1],F=s[4],R=s[7],C=s[2],w=s[5],h=s[8];return r[0]=a*S+o*T+l*C,r[3]=a*g+o*F+l*w,r[6]=a*_+o*R+l*h,r[1]=c*S+u*T+f*C,r[4]=c*g+u*F+f*w,r[7]=c*_+u*R+f*h,r[2]=d*S+p*T+x*C,r[5]=d*g+p*F+x*w,r[8]=d*_+p*R+x*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,x=e*f+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=f*S,t[1]=(s*c-u*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Kt,Qc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var ce=Pd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=Gs("canvas")),Ji.width=t.width,Ji.height=t.height;let s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Ld=0,el=new W,Ge=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=Ve,a=ri,o=_n,l=on,c=i.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_r(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=kl;Ge.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],S=l[2],g=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+S)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,R=(p+1)/2,C=(_+1)/2,w=(u+d)/4,h=(f+S)/4,v=(x+g)/4;return F>R&&F>C?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=w/n,r=h/n):R>C?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=w/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=h/r,s=v/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-x)*(g-x)+(f-S)*(f-S)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(f-S)/T,this.z=(d-u)/T,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ms=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,d,p,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,S,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,S,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=d,_[3]=p,_[7]=x,_[11]=S,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,x=o*u,S=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=c*u,S=c*f;e[0]=d+S*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=c*u,S=c*f;e[0]=d-S*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,x=o*u,S=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=S-d*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=d-S*f}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+S,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Nd)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),mi.crossVectors(n,hn),mi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),mi.crossVectors(n,hn)),mi.normalize(),Dr.crossVectors(hn,mi),s[0]=mi.x,s[4]=Dr.x,s[8]=hn.x,s[1]=mi.y,s[5]=Dr.y,s[9]=hn.y,s[2]=mi.z,s[6]=Dr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],S=n[6],g=n[10],_=n[14],T=n[3],F=n[7],R=n[11],C=n[15],w=s[0],h=s[4],v=s[8],E=s[12],b=s[1],A=s[5],N=s[9],I=s[13],U=s[2],V=s[6],j=s[10],O=s[14],J=s[3],et=s[7],ot=s[11],St=s[15];return r[0]=a*w+o*b+l*U+c*J,r[4]=a*h+o*A+l*V+c*et,r[8]=a*v+o*N+l*j+c*ot,r[12]=a*E+o*I+l*O+c*St,r[1]=u*w+f*b+d*U+p*J,r[5]=u*h+f*A+d*V+p*et,r[9]=u*v+f*N+d*j+p*ot,r[13]=u*E+f*I+d*O+p*St,r[2]=x*w+S*b+g*U+_*J,r[6]=x*h+S*A+g*V+_*et,r[10]=x*v+S*N+g*j+_*ot,r[14]=x*E+S*I+g*O+_*St,r[3]=T*w+F*b+R*U+C*J,r[7]=T*h+F*A+R*V+C*et,r[11]=T*v+F*N+R*j+C*ot,r[15]=T*E+F*I+R*O+C*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],S=t[7],g=t[11],_=t[15],T=l*p-c*d,F=o*p-c*f,R=o*d-l*f,C=a*p-c*u,w=a*d-l*u,h=a*f-o*u;return e*(S*T-g*F+_*R)-n*(x*T-g*C+_*w)+s*(x*F-S*C+_*h)-r*(x*R-S*w+g*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],S=t[13],g=t[14],_=t[15],T=e*o-n*a,F=e*l-s*a,R=e*c-r*a,C=n*l-s*o,w=n*c-r*o,h=s*c-r*l,v=u*S-f*x,E=u*g-d*x,b=u*_-p*x,A=f*g-d*S,N=f*_-p*S,I=d*_-p*g,U=T*I-F*N+R*A+C*b-w*E+h*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*I-l*N+c*A)*V,t[1]=(s*N-n*I-r*A)*V,t[2]=(S*h-g*w+_*C)*V,t[3]=(d*w-f*h-p*C)*V,t[4]=(l*b-a*I-c*E)*V,t[5]=(e*I-s*b+r*E)*V,t[6]=(g*R-x*h-_*F)*V,t[7]=(u*h-d*R+p*F)*V,t[8]=(a*N-o*b+c*v)*V,t[9]=(n*b-e*N-r*v)*V,t[10]=(x*w-S*R+_*T)*V,t[11]=(f*R-u*w-p*T)*V,t[12]=(o*E-a*A-l*v)*V,t[13]=(e*A-n*E+s*v)*V,t[14]=(S*F-x*C-g*T)*V,t[15]=(u*C-f*F+d*T)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,x=r*f,S=a*u,g=a*f,_=o*f,T=l*c,F=l*u,R=l*f,C=n.x,w=n.y,h=n.z;return s[0]=(1-(S+_))*C,s[1]=(p+R)*C,s[2]=(x-F)*C,s[3]=0,s[4]=(p-R)*w,s[5]=(1-(d+_))*w,s[6]=(g+T)*w,s[7]=0,s[8]=(x+F)*h,s[9]=(g-T)*h,s[10]=(1-(d+S))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,u=1/o,f=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===vn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ds)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===vn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===ds)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new W,An=new he,Dd=new W(0,0,0),Nd=new W(1,1,1),mi=new W,Dr=new W,hn=new W,tu=new he,eu=new Re,Ue=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,nu=new W,Qi=new Re,Jn=new he,Nr=new W,Ns=new W,Fd=new W,Od=new Re,iu=new W(1,0,0),su=new W(0,1,0),ru=new W(0,0,1),au={type:"added"},Bd={type:"removed"},ji={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,sl=!0,rn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ue,n=new Re,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ns,Nr,this.up):Jn.lookAt(Nr,Ns,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Jn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),ji.child=t,this.dispatchEvent(ji),ji.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=t}};rn.DEFAULT_UP=new W(0,1,0);var yn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),_=this._getHandJoint(c,S);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Ad(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rl(a,r,t+1/3),this.g=rl(a,r,t),this.b=rl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ce.workingToColorSpace(Je.copy(this),t),Math.round(oe(Je.r*255,0,255))*65536+Math.round(oe(Je.g*255,0,255))*256+Math.round(oe(Je.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=He){ce.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Di),Rn.s===0&&(Rn.h=Di.h),Di.s===0&&(Di.h=Rn.h);let n=Ko(Rn.h,Di.h,e),s=Ko(Rn.s,Di.s,e),r=Ko(Rn.l,Di.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new jt;jt.NAMES=ch;var Xs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new W,Kn=new W,al=new W,Qn=new W,ts=new W,es=new W,ou=new W,ol=new W,ll=new W,cl=new W,ul=new ve,hl=new ve,dl=new ve,qs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Kn.subVectors(n,e),al.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(Kn),l=Cn.dot(al),c=Kn.dot(Kn),u=Kn.dot(al),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ul.setScalar(0),hl.setScalar(0),dl.setScalar(0),ul.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Kn.subVectors(t,e),Cn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ts.subVectors(s,n),es.subVectors(r,n),ol.subVectors(t,n);let l=ts.dot(ol),c=es.dot(ol);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let u=ts.dot(ll),f=es.dot(ll);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ts,a);cl.subVectors(t,r);let p=ts.dot(cl),x=es.dot(cl);if(x>=0&&p<=x)return e.copy(r);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(es,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return ou.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(ou,o);let _=1/(g+S+d);return a=S*_,o=d*_,e.copy(n).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Us),Fr.subVectors(this.max,Us),ns.subVectors(t.a,Us),is.subVectors(t.b,Us),ss.subVectors(t.c,Us),!fl(kd,ns,is,ss,Fr)))return!1;gi.subVectors(is,ns),_i.subVectors(ss,is),Ni.subVectors(ns,ss);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Ni.y,Ni.x,0];return fl(e,ns,is,ss,Fr)?(Or.crossVectors(gi,_i),e=[Or.x,Or.y,Or.z],fl(e,ns,is,ss,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new W,new W,new W,new W,new W,new W,new W,new W],Pn=new W,Ur=new Hn,ns=new W,is=new W,ss=new W,gi=new W,_i=new W,Ni=new W,Us=new W,Fr=new W,Or=new W,Ui=new W,kd=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Le=new W,Br=new ee,Hd=0,sn=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cd(t,this.array)}};var Ys=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=new Hn,Fs=new W,pl=new W,vi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(pl)),this.expandByPoint(Fs.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gd=0,xn=new he,ml=new rn,rs=new W,dn=new Hn,Os=new Hn,Un=new W,zr=new W,kr=new W,Ce=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?$s:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,dn.min),kr.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(dn.min,Os.min),kr.addVectors(dn.max,Os.max),dn.expandByPoint(zr),dn.expandByPoint(kr)):(dn.expandByPoint(Os.min),dn.expandByPoint(Os.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Un.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(t,c),Un.add(rs)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new W,l[E]=new W;let u=new W,f=new W,d=new W,p=new ee,x=new ee,S=new ee,g=new W,_=new W;function T(E,b,A){c[E]=c[b]=c[A]=1,u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,A),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,b),S.fromBufferAttribute(r,A),f.sub(u),d.sub(u),x.sub(p),S.sub(p);let N=1/(x.x*S.y-S.x*x.y);isFinite(N)&&(g.copy(f).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(N),_.copy(d).multiplyScalar(x.x).addScaledVector(f,-S.x).multiplyScalar(N),o[E].add(g),o[b].add(g),o[A].add(g),l[E].add(_),l[b].add(_),l[A].add(_))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let E=0,b=F.length;E<b;++E){let A=F[E],N=A.start,I=A.count;for(let U=N,V=Math.min(t.count,N+I);U<V;U+=3)T(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let R=new W,C=new W,w=new W,h=new W;function v(E){w.fromBufferAttribute(s,E),h.copy(w);let b=o[E];R.copy(b),R.sub(w.multiplyScalar(w.dot(b))).normalize(),R.lengthSq()===0&&(Math.abs(h.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(h,R).normalize()),C.crossVectors(h,b);let N=C.dot(l[E])<0?-1:1;a.setXYZW(E,R.x,R.y,R.z,N)}for(let E=0,b=n.count;E<b;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),S=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let _=0;_<u;_++)d[x++]=c[p++]}return new sn(d,u,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new W,Wd=new W,Xd=new Kt,In=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xd.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qd=0,yi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=ys,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ll,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new In().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ti=new W,_l=new W,Hr=new W,Vr=new W,Zs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),u=Math.abs(1-a*a),f,d,p,x;if(u>0)if(f=a*l-o,d=a*o-l,x=r*u,f>=0)if(d>=-x)if(d<=x){let S=1/u;f*=S,d*=S,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_l).addScaledVector(Hr,d),p}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,x=e.x-a.x,S=e.y-a.y,g=e.z-a.z,_=n.x-a.x,T=n.y-a.y,F=n.z-a.z,R=Math.abs(l),C=Math.abs(c),w=Math.abs(u),h,v,E,b,A,N,I,U,V,j,O,J;if(R>=C&&R>=w?(E=l,N=f,V=x,J=_,l>=0?(h=c,v=u,b=d,A=p,I=S,U=g,j=T,O=F):(h=u,v=c,b=p,A=d,I=g,U=S,j=F,O=T)):C>=w?(E=c,N=d,V=S,J=T,c>=0?(h=u,v=l,b=p,A=f,I=g,U=x,j=F,O=_):(h=l,v=u,b=f,A=p,I=x,U=g,j=_,O=F)):(E=u,N=p,V=g,J=F,u>=0?(h=l,v=c,b=f,A=d,I=x,U=S,j=_,O=T):(h=c,v=l,b=d,A=f,I=S,U=x,j=T,O=_)),E===0)return null;let et=h/E,ot=v/E,St=1/E,gt=b-et*N,Dt=A-ot*N,it=I-et*V,vt=U-ot*V,At=j-et*J,Ht=O-ot*J,Mt=At*vt-Ht*it,Vt=gt*Ht-Dt*At,Y=it*Dt-vt*gt;if(s){if(Mt<0||Vt<0||Y<0)return null}else if((Mt<0||Vt<0||Y<0)&&(Mt>0||Vt>0||Y>0))return null;let st=Mt+Vt+Y;if(st===0)return null;let wt=St*(Mt*N+Vt*V+Y*J);return(st>0?wt<0:wt>0)?null:this.at(wt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new he,Fi=new Zs,Gr=new vi,cu=new W,Wr=new W,Xr=new W,qr=new W,uu=new W,hu=new W,du=new W,Yr=new ee,$r=new ee,Zr=new ee,xl=new ve,Jr=new ve,fu=new W,Kr=new W,xe=class extends rn{constructor(t=new Ce,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(xl.fromBufferAttribute(a[c],e),o?Jr.addScaledVector(xl,f):Jr.addScaledVector(xl.sub(n),f))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Gr,cu)===null||Fi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let g=d[x],_=a[g.materialIndex],T=Math.max(g.start,p.start),F=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let R=T,C=F;R<C;R+=3){let w=o.getX(R),h=o.getX(R+1),v=o.getX(R+2);s=Qr(this,_,t,n,c,u,f,w,h,v),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=x,_=S;g<_;g+=3){let T=o.getX(g),F=o.getX(g+1),R=o.getX(g+2);s=Qr(this,a,t,n,c,u,f,T,F,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let g=d[x],_=a[g.materialIndex],T=Math.max(g.start,p.start),F=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let R=T,C=F;R<C;R+=3){let w=R,h=R+1,v=R+2;s=Qr(this,_,t,n,c,u,f,w,h,v),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=x,_=S;g<_;g+=3){let T=g,F=g+1,R=g+2;s=Qr(this,a,t,n,c,u,f,T,F,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yd(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vn,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let u=Yd(i,t,e,n,Wr,Xr,qr,fu);if(u){let f=new W;qs.getBarycoord(fu,Wr,Xr,qr,f),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,$r),i.getVertexAttribute("uv",c,Zr),u.uv=new ee().addScaledVector(Yr,f.x).addScaledVector($r,f.y).addScaledVector(Zr,f.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,$r),i.getVertexAttribute("uv1",c,Zr),u.uv1=new ee().addScaledVector(Yr,f.x).addScaledVector($r,f.y).addScaledVector(Zr,f.z)),a&&(i.getVertexAttribute("normal",o,uu),i.getVertexAttribute("normal",l,hu),i.getVertexAttribute("normal",c,du),u.normal=new W().addScaledVector(uu,f.x).addScaledVector(hu,f.y).addScaledVector(du,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};qs.getNormal(Wr,Xr,qr,d.normal),u.face=d,u.barycoord=f}return u}var Js=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Te,u=Te,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new he,pu=new he,jr=[],mu=new Hn,$d=new he,Bs=new xe,zs=new vi,Mi=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$d)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),mu.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),zs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),pu.multiplyMatrices(n,as),Bs.matrixWorld=pu,Bs.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Ha,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Oi=new vi,Zd=new ee(.5,.5),ta=new W,Si=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],x=r[8],S=r[9],g=r[10],_=r[11],T=r[12],F=r[13],R=r[14],C=r[15];if(s[0].setComponents(c-a,p-u,_-x,C-T).normalize(),s[1].setComponents(c+a,p+u,_+x,C+T).normalize(),s[2].setComponents(c+o,p+f,_+S,C+F).normalize(),s[3].setComponents(c-o,p-f,_-S,C-F).normalize(),n)s[4].setComponents(l,d,g,R).normalize(),s[5].setComponents(c-l,p-d,_-g,C-R).normalize();else if(s[4].setComponents(c-l,p-d,_-g,C-R).normalize(),e===vn)s[5].setComponents(c+l,p+d,_+g,C+R).normalize();else if(e===ds)s[5].setComponents(l,d,g,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=Zd.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new he,ya=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ks=class extends Ge{constructor(t=[],e=si,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Ge{constructor(t,e,n=Dn,s,r,a,o=Te,l=Te,c,u=zn,f=1){if(u!==zn&&u!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},js=class extends ii{constructor(t,e=Dn,n=si,s,r,a=Te,o=Te,l,c=zn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},We=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function x(S,g,_,T,F,R,C,w,h,v,E){let b=R/h,A=C/v,N=R/2,I=C/2,U=w/2,V=h+1,j=v+1,O=0,J=0,et=new W;for(let ot=0;ot<j;ot++){let St=ot*A-I;for(let gt=0;gt<V;gt++){let Dt=gt*b-N;et[S]=Dt*T,et[g]=St*F,et[_]=U,c.push(et.x,et.y,et.z),et[S]=0,et[g]=0,et[_]=w>0?1:-1,u.push(et.x,et.y,et.z),f.push(gt/h),f.push(1-ot/v),O+=1}}for(let ot=0;ot<v;ot++)for(let St=0;St<h;St++){let gt=d+St+V*ot,Dt=d+St+V*(ot+1),it=d+(St+1)+V*(ot+1),vt=d+(St+1)+V*ot;l.push(gt,Dt,vt),l.push(Dt,it,vt),J+=6}o.addGroup(p,J,E),p+=J,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sn=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,u=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],x=0,S=[],g=n/2,_=0;T(),a===!1&&(t>0&&F(!0),e>0&&F(!1)),this.setIndex(u),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function T(){let R=new W,C=new W,w=0,h=(e-t)/n;for(let v=0;v<=r;v++){let E=[],b=v/r,A=b*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,U=I*l+o,V=Math.sin(U),j=Math.cos(U);C.x=A*V,C.y=-b*n+g,C.z=A*j,f.push(C.x,C.y,C.z),R.set(V,h,j).normalize(),d.push(R.x,R.y,R.z),p.push(I,1-b),E.push(x++)}S.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let b=S[E][v],A=S[E+1][v],N=S[E+1][v+1],I=S[E][v+1];(t>0||E!==0)&&(u.push(b,A,I),w+=3),(e>0||E!==r-1)&&(u.push(A,N,I),w+=3)}c.addGroup(_,w,0),_+=w}function F(R){let C=x,w=new ee,h=new W,v=0,E=R===!0?t:e,b=R===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),x++;let A=x;for(let N=0;N<=s;N++){let U=N/s*l+o,V=Math.cos(U),j=Math.sin(U);h.x=E*j,h.y=g*b,h.z=E*V,f.push(h.x,h.y,h.z),d.push(0,b,0),w.x=V*.5+.5,w.y=j*.5*b+.5,p.push(w.x,w.y),x++}for(let N=0;N<s;N++){let I=C+N,U=A+N;R===!0?u.push(U,U+1,I):u.push(U+1,U,I),v+=3}c.addGroup(_,v,R===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ln=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,p=[],x=[],S=[],g=[];for(let _=0;_<u;_++){let T=_*d-a;for(let F=0;F<c;F++){let R=F*f-r;x.push(R,-T,0),S.push(0,0,1),g.push(F/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let T=0;T<o;T++){let F=T+c*_,R=T+c*(_+1),C=T+1+c*(_+1),w=T+1+c*_;p.push(F,R,w),p.push(R,C,w)}this.setIndex(p),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(S,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new W,p=new W,x=new W;for(let S=0;S<=n;S++){let g=a+S/n*o;for(let _=0;_<=s;_++){let T=_/s*r;p.x=(t+e*Math.cos(g))*Math.cos(T),p.y=(t+e*Math.cos(g))*Math.sin(T),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(T),d.y=t*Math.sin(T),x.subVectors(p,d).normalize(),u.push(x.x,x.y,x.z),f.push(_/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){let _=(s+1)*S+g-1,T=(s+1)*(S-1)+g-1,F=(s+1)*(S-1)+g,R=(s+1)*S+g;l.push(_,T,R),l.push(T,F,R)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_u(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ec(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var uh={clone:Wi,merge:Qe},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},er=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,o=2*e-n;break;case bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:a=t,l=2*n-e;break;case bl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),S=x*x,g=S*x,_=-d*g+2*d*S-d*x,T=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*x+1,F=(-1-p)*g+(1.5+p)*S+.5*x,R=p*g-p*S;for(let C=0;C!==o;++C)r[C]=_*a[u+C]+T*a[c+C]+F*a[l+C]+R*a[f+C];return r}},Ta=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},wa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Aa=class extends bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-e)/(s-e),S=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*x;return r}let d=o*2,p=t-1;for(let x=0;x!==o;++x){let S=a[c+x],g=a[l+x],_=p*d+x*2,T=f[_],F=f[_+1],R=t*d+x*2,C=u[R],w=u[R+1],h=tf(n,e,T,C,s);r[x]=hh(h,S,F,w,g)}return r}};function hh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Aa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let S=e[f+x];if(S!==e[d+x]||S!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ga;var Ei=class extends pn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ks;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="color";var Ca=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="number";var Pa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Re.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends pn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ks;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dh=new La,Da=class{constructor(t){this.manager=t!==void 0?t:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var vl=new he,yu=new W,Mu=new W,Ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new W,ia=new Re,Fn=new W,ir=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new W,Su=new ee,bu=new ee,nn=class extends ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,bu),e.subVectors(bu,Su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sr=class extends ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},El=class extends Ua{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,cs=1,xs=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new nn(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new nn(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new nn(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new nn(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new nn(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nc="\\[\\]\\.:\\/",ef=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",nf="[^"+nc.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",ic),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],Tl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(e.objectIndex)||sa.includes(s)||sa.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Tl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var Eu=new he,ar=class{constructor(t,e,n=0,s=1/0){this.ray=new Zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return wl(t,this,n,e),n.sort(Tu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wl(t[s],this,n,e);return n.sort(Tu),n}};function Tu(i,t){return i.distance-t.distance}function wl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wl(r[a],t,e,!0)}}var Al=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ei=uf();function uf(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function hf(i){Math.abs(i)>65504&&$t("DataUtils.toHalfFloat(): Value out of range."),i=oe(i,-65504,65504),ei.floatView[0]=i;let t=ei.uint32View[0],e=t>>23&511;return ei.baseTable[e]+((t&8388607)>>ei.shiftTable[e])}function df(i){let t=i>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[t]+(i&1023)]+ei.exponentTable[t],ei.floatView[0]}var or=class{static toHalfFloat(t){return hf(t)}static fromHalfFloat(t){return df(t)}};function sc(i,t,e,n){let s=ff(n);switch(e){case ql:return i*t;case Ha:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case Ga:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Za:case Ja:case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case mr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case _o:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vo:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gr:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ff(i){switch(i){case on:case Vl:return{byteLength:1,components:1};case Ms:case Gl:case gn:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case Dn:case Ba:case mn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mf(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let S=d[p],g=d[x];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++p,d[p]=g)}d.length=p+1;for(let x=0,S=d.length;x<S;x++){let g=d[x];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,op=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,um=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Em=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Om=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:xf,alphamap_pars_fragment:vf,alphatest_fragment:yf,alphatest_pars_fragment:Mf,aomap_fragment:Sf,aomap_pars_fragment:bf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:wf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Nf,color_fragment:Uf,color_pars_fragment:Ff,color_pars_vertex:Of,color_vertex:Bf,common:zf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Vf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Zf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:op,envmap_vertex:Kf,fog_vertex:Qf,fog_pars_vertex:jf,fog_fragment:tp,fog_pars_fragment:ep,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:sp,lights_lambert_pars_fragment:rp,lights_pars_begin:ap,lights_toon_fragment:lp,lights_toon_pars_fragment:cp,lights_phong_fragment:up,lights_phong_pars_fragment:hp,lights_physical_fragment:dp,lights_physical_pars_fragment:fp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:bp,map_particle_fragment:Ep,map_particle_pars_fragment:Tp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Np,normal_pars_fragment:Up,normal_pars_vertex:Fp,normal_vertex:Op,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Vp,opaque_fragment:Gp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:qp,dithering_fragment:Yp,dithering_pars_fragment:$p,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Qp,shadowmap_vertex:jp,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:um,uv_pars_fragment:hm,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:xm,cube_vert:vm,cube_frag:ym,depth_vert:Mm,depth_frag:Sm,distance_vert:bm,distance_frag:Em,equirect_vert:Tm,equirect_frag:wm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Fm,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:Gm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:$m},yr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ks(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new We(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Hi});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Ve),new xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xs(1,10,null),this._boxMesh=new xe(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ao(i,t,e){return new yr(i,{minFilter:ri,generateMipmaps:t,type:gn,colorSpace:Hs,depthBuffer:e})}function bs(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:an,blending:Hi,depthTest:!1,depthWrite:!1})}function fh(i){return bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ph(i){return bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zm=256,mh=256,Jm=512,oc=class{constructor(t){this._cubeMapGenerator=new wo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bo(6/r),16),Zm),o=Math.min(2*a,mh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ao(a,!1,!1),n.texture.minFilter=Ve);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Km());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===si||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bo(s),mh),Jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Km(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},qn={basic:{uniforms:Qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Qe([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Qe([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Qe([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Qe([Ct.points,Ct.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Qe([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Qe([Ct.common,Ct.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Qe([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Qe([Ct.sprite,Ct.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Qe([Ct.common,Ct.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Qe([Ct.lights,Ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};qn.physical={uniforms:Qe([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Eo={r:0,b:0,g:0},Qm=new he,Uh=new Kt;Uh.set(-1,0,0,0,1,0,0,0,1);function jm(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,p=new WeakMap,x=null;function S(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let h=w.mapping;(h===si||h===Ai||h===cr||h===ur)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(C):w=t.get(w)}return w}function g(C){let w=C.background,h=p.get(C);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(C,h));let v=C.backgroundBlurriness;if(h.texture!==w||h.version!==w.pmremVersion||h.blurriness!==v){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;x===null&&(x=new oc(i)),h.renderTarget=x.fromTexture(w,v,h.renderTarget),h.texture!==w&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),w.addEventListener("dispose",h.onTextureDispose),h.texture=w),h.version=w.pmremVersion,h.blurriness=v}return h.renderTarget.texture}function _(C){let w=!1,h=S(C);h===null?F(a,o):h&&h.isColor&&(F(h,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(C,w){let h=S(w);h&&h.isCubeTexture?(c===void 0&&(c=new xe(new We(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Wi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(w.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uh),c.material.toneMapped=ce.getTransfer(h.colorSpace)!==_e,(u!==h||f!==h.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new xe(new Ln(2,2),new Ke({name:"BackgroundMaterial",uniforms:Wi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(h.colorSpace)!==_e,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function F(C,w){C.getRGB(Eo,ec(i)),e.buffers.color.setClear(Eo.r,Eo.g,Eo.b,w,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,F(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,F(a,o)},render:_,addToRenderList:T,dispose:R}}function t0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,N,I,U,V){let j=!1,O=f(A,U,I,N);r!==O&&(r=O,c(r.object)),j=p(A,U,I,V),j&&x(A,U,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,R(A,N,I,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,N,I,U){let V=U.wireframe===!0,j=n[N.id];j===void 0&&(j={},n[N.id]=j);let O=A.isInstancedMesh===!0?A.id:0,J=j[O];J===void 0&&(J={},j[O]=J);let et=J[I.id];et===void 0&&(et={},J[I.id]=et);let ot=et[V];return ot===void 0&&(ot=d(l()),et[V]=ot),ot}function d(A){let N=[],I=[],U=[];for(let V=0;V<e;V++)N[V]=0,I[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:A,attributes:{},index:null}}function p(A,N,I,U){let V=r.attributes,j=N.attributes,O=0,J=I.getAttributes();for(let et in J)if(J[et].location>=0){let St=V[et],gt=j[et];if(gt===void 0&&(et==="instanceMatrix"&&A.instanceMatrix&&(gt=A.instanceMatrix),et==="instanceColor"&&A.instanceColor&&(gt=A.instanceColor)),St===void 0||St.attribute!==gt||gt&&St.data!==gt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function x(A,N,I,U){let V={},j=N.attributes,O=0,J=I.getAttributes();for(let et in J)if(J[et].location>=0){let St=j[et];St===void 0&&(et==="instanceMatrix"&&A.instanceMatrix&&(St=A.instanceMatrix),et==="instanceColor"&&A.instanceColor&&(St=A.instanceColor));let gt={};gt.attribute=St,St&&St.data&&(gt.data=St.data),V[et]=gt,O++}r.attributes=V,r.attributesNum=O,r.index=U}function S(){let A=r.newAttributes;for(let N=0,I=A.length;N<I;N++)A[N]=0}function g(A){_(A,0)}function _(A,N){let I=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;I[A]=1,U[A]===0&&(i.enableVertexAttribArray(A),U[A]=1),V[A]!==N&&(i.vertexAttribDivisor(A,N),V[A]=N)}function T(){let A=r.newAttributes,N=r.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==A[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function F(A,N,I,U,V,j,O){O===!0?i.vertexAttribIPointer(A,N,I,V,j):i.vertexAttribPointer(A,N,I,U,V,j)}function R(A,N,I,U){S();let V=U.attributes,j=I.getAttributes(),O=N.defaultAttributeValues;for(let J in j){let et=j[J];if(et.location>=0){let ot=V[J];if(ot===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(ot=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(ot=A.instanceColor)),ot!==void 0){let St=ot.normalized,gt=ot.itemSize,Dt=t.get(ot);if(Dt===void 0)continue;let it=Dt.buffer,vt=Dt.type,At=Dt.bytesPerElement,Ht=vt===i.INT||vt===i.UNSIGNED_INT||ot.gpuType===Ba;if(ot.isInterleavedBufferAttribute){let Mt=ot.data,Vt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Y=ot.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let st=0;st<et.locationSize;st++)_(et.location+st,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let st=0;st<et.locationSize;st++)g(et.location+st);i.bindBuffer(i.ARRAY_BUFFER,it);for(let st=0;st<et.locationSize;st++)F(et.location+st,gt/et.locationSize,vt,St,Vt*At,(Y+gt/et.locationSize*st)*At,Ht)}else{if(ot.isInstancedBufferAttribute){for(let Mt=0;Mt<et.locationSize;Mt++)_(et.location+Mt,ot.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<et.locationSize;Mt++)g(et.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Mt=0;Mt<et.locationSize;Mt++)F(et.location+Mt,gt/et.locationSize,vt,St,gt*At,gt/et.locationSize*Mt*At,Ht)}}else if(O!==void 0){let St=O[J];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(et.location,St);break;case 3:i.vertexAttrib3fv(et.location,St);break;case 4:i.vertexAttrib4fv(et.location,St);break;default:i.vertexAttrib1fv(et.location,St)}}}}T()}function C(){E();for(let A in n){let N=n[A];for(let I in N){let U=N[I];for(let V in U){let j=U[V];for(let O in j)u(j[O].object),delete j[O];delete U[V]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let I in N){let U=N[I];for(let V in U){let j=U[V];for(let O in j)u(j[O].object),delete j[O];delete U[V]}}delete n[A.id]}function h(A){for(let N in n){let I=n[N];for(let U in I){let V=I[U];if(V[A.id]===void 0)continue;let j=V[A.id];for(let O in j)u(j[O].object),delete j[O];delete V[A.id]}}}function v(A){for(let N in n){let I=n[N],U=A.isInstancedMesh===!0?A.id:0,V=I[U];if(V!==void 0){for(let j in V){let O=V[j];for(let J in O)u(O[J].object),delete O[J];delete V[j]}delete I[U],Object.keys(I).length===0&&delete n[N]}}}function E(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:h,initAttributes:S,enableAttribute:g,disableUnusedAttributes:T}}function e0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==_n&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let v=h===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==on&&h!==mn&&!v&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&($t("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:T,maxVaryings:F,maxFragmentUniforms:R,maxSamples:C,samples:w}}function i0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new In,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,_=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let T=r?0:n,F=T*4,R=_.clippingState||null;l.value=R,R=u(x,d,F,p);for(let C=0;C!==F;++C)R[C]=e[C];_.clippingState=R,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,p,x){let S=f!==null?f.length:0,g=null;if(S!==0){if(g=l.value,x!==!0||g===null){let _=p+S*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<_)&&(g=new Float32Array(_));for(let F=0,R=p;F!==S;++F,R+=4)a.copy(f[F]).applyMatrix4(T,o),a.normal.toArray(g,R),g[R+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var gh=256,s0=3,r0=20,Fh=256,Oh=16,a0=3,o0=new W,l0=new jt,Ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=o0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(l0));let g=new xs(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gh,bo(t))}_fromTexture(t,e){t.mapping===si||t.mapping===Ai?this._setSize(t.image.length===0?gh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ao(t,!1,!1),n=Math.log2(t)-s0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c0(),this._integrationMaterial=u0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Oh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-a0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Fh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c0(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u0(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h0(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===cr||p===ur)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new yr(x.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===cr||p===ur,S=p===si||p===Ai;if(x||S){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Ro(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return x&&T&&T.height>0||S&&T&&l(T)?(n===null&&(n=new Ro(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===cr?d.mapping=si:p===ur&&(d.mapping=Ai),d}function l(d){let p=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function f0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function f(x){let S=x.index,g=x.attributes.position,_=0;if(g===void 0)return;let T=S!==null?S.count:g.count-1,F=g.count>=65535?$s:Ys,R=new F(Math.ceil(T/3)*6,1),C=R.array;if(S!==null){let h=S.array;_=S.version;for(let v=0,E=0;v<T;v+=3){let b=h[v+0],A=h[v+1],N=h[v+2];C[E++]=b,C[E++]=A,C[E++]=A,C[E++]=N,C[E++]=N,C[E++]=b}}else{_=g.version;for(let h=0,v=0;h<T;h+=3){let E=h+0,b=h+1,A=h+2;C[v++]=E,C[v++]=b,C[v++]=b,C[v++]=A,C[v++]=A,C[v++]=E}}R.version=_;let w=r.get(x);w&&t.remove(w),r.set(x,R)}function d(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function m0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let S=0;for(let g=0;g<p;g++)S+=d[g];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function g0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let E=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],F=0;p===!0&&(F=1),x===!0&&(F=2),S===!0&&(F=3);let R=o.attributes.position.count*F,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let w=new Float32Array(R*C*4*f),h=new Ws(w,R,C,f);h.type=mn,h.needsUpdate=!0;let v=F*4;for(let b=0;b<f;b++){let A=g[b],N=_[b],I=T[b],U=R*C*4*b;for(let V=0;V<A.count;V++){let j=V*v;p===!0&&(s.fromBufferAttribute(A,V),w[U+j+0]=s.x,w[U+j+1]=s.y,w[U+j+2]=s.z,w[U+j+3]=0),x===!0&&(s.fromBufferAttribute(N,V),w[U+j+4]=s.x,w[U+j+5]=s.y,w[U+j+6]=s.z,w[U+j+7]=0),S===!0&&(s.fromBufferAttribute(I,V),w[U+j+8]=s.x,w[U+j+9]=s.y,w[U+j+10]=s.z,w[U+j+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:h,size:new ee(R,C)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x0(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var v0={[Nl]:"LINEAR_TONE_MAPPING",[Ul]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function y0(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ce;u.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new xe(u,f),p=new sr(-1,1,1,-1,0,1),x=null,S=null,g=!1,_,T=null,F=[],R=!1,C=performance.now();this.setSize=function(w,h){a.setSize(w,h),o!==null&&o.setSize(w,h),l!==null&&l.setSize(w,h);for(let v=0;v<F.length;v++){let E=F[v];E.setSize&&E.setSize(w,h)}},this.setEffects=function(w){F=w,R=F.length>0&&F[0].isRenderPass===!0;let h=a.width,v=a.height;F.length>0&&o===null&&(o=new fn(h,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(h,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&F.some(b=>b.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ii(h,v),r===!0&&(c.format=Wn,c.type=Gi)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let b=0;b<F.length;b++){let A=F[b];A.setSize&&A.setSize(h,v),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,h){if(g||w.toneMapping===Gn&&F.length===0)return!1;if(T=h,h!==null){let v=h.width,E=h.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return R===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=Gn,!0},this.hasRenderPass=function(){return R},this.end=function(w){w.toneMapping=_,g=!0;let h=performance.now(),v=(h-C)/1e3;C=h;let E=a,b=o;for(let A=0;A<F.length;A++){let N=F[A];N.enabled!==!1&&(N.render(w,b,E,v),N.needsSwap!==!1&&(E=b,b=b===o?l:o))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,f.defines={},ce.getTransfer(x)===_e&&(f.defines.SRGB_TRANSFER="");let A=v0[S];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(T),w.render(d,p),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Bh=new Ge,zh=new ii(1,1),kh=new js(1),Hh=new Ws,Vh=new ms,Gh=new Ks,_h=[],xh=[],vh=new Float32Array(16),yh=new Float32Array(9),Mh=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function T0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Be(e,n)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),Be(e,n)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Be(e,n)}}function R0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Io(i){return i.version===0&&(i.compareFunction=Jl,i.needsUpdate=!0),i}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Io(zh):r=Bh,e.setTexture2D(t||r,s)}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Io(kh):r=Gh,e.setTextureCube(t||r,s)}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function k0(i){switch(i){case 5126:return M0;case 35664:return S0;case 35665:return b0;case 35666:return E0;case 35674:return T0;case 35675:return w0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return I0;case 5125:return L0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}function H0(i,t){i.uniform1fv(this.addr,t)}function V0(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function G0(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function W0(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function X0(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q0(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y0(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $0(i,t){i.uniform1iv(this.addr,t)}function Z0(i,t){i.uniform2iv(this.addr,t)}function J0(i,t){i.uniform3iv(this.addr,t)}function K0(i,t){i.uniform4iv(this.addr,t)}function Q0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function tg(i,t){i.uniform3uiv(this.addr,t)}function eg(i,t){i.uniform4uiv(this.addr,t)}function ng(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io(zh):a=Bh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vh,r[a])}function sg(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Io(kh):a=Gh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function ag(i){switch(i){case 5126:return H0;case 35664:return V0;case 35665:return G0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return $0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return Q0;case 36294:return j0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}var lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}},cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}},uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sh(e,c===void 0?new lc(o,i,t):new cc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new uc(o),Sh(e,f)),e=f}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);og(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lg=37297,cg=0;function ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eh=new Kt;function hg(i){ce._getMatrix(Eh,ce.workingColorSpace,i);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(t),o)}else return r}function dg(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fg={[Nl]:"Linear",[Ul]:"Reinhard",[Fl]:"Cineon",[lr]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function pg(i,t){let e=fg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var To=new W;function mg(){ce.getLuminanceCoefficients(To);let i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vr(i){return i!==""}function wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(vg,yg)}function yg(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(Mg,Sg)}function Sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bg={[ki]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tg={[Ai]:"ENVMAP_MODE_REFRACTION"};function wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ag={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function Rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ag[i.combine]||"ENVMAP_BLENDING_NONE"}function Cg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wg(e),f=Rg(e),d=gg(e),p=_g(r),x=s.createProgram(),S,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vr).join(`
`),g.length>0&&(g+=`
`)):(S=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Gn?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=hc(a),a=wh(a,e),a=Ah(a,e),o=hc(o),o=wh(o,e),o=Ah(o,e),a=Rh(a),o=Rh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=_+S+a,F=_+g+o,R=bh(s,s.VERTEX_SHADER,T),C=bh(s,s.FRAGMENT_SHADER,F);s.attachShader(x,R),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(R)||"",I=s.getShaderInfoLog(C)||"",U=A.trim(),V=N.trim(),j=I.trim(),O=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,C);else{let et=Th(s,R,"vertex"),ot=Th(s,C,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+et+`
`+ot)}else U!==""?$t("WebGLProgram: Program Info Log:",U):(V===""||j==="")&&(J=!1);J&&(b.diagnostics={runnable:O,programLog:U,vertexShader:{log:V,prefix:S},fragmentShader:{log:j,prefix:g}})}s.deleteShader(R),s.deleteShader(C),h=new Ss(s,x),v=xg(s,x)}let h;this.getUniforms=function(){return h===void 0&&w(this),h};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,lg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var Pg=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fc(t),e.set(t,n)),n}},fc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Ig(i){return i===Ri||i===mr||i===gr}function Lg(i,t,e,n,s,r){let a=new gs,o=new dc,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return l.add(h),h===0?"uv":`uv${h}`}function x(h,v,E,b,A,N){let I=b.fog,U=A.geometry,V=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?b.environment:null,j=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,O=t.get(h.envMap||V,j),J=d[h.type],et=n.precision;h.precision!==null&&(et=n.getMaxPrecision(h.precision),et!==h.precision&&$t("WebGLProgram.getParameters:",h.precision,"not supported, using",et,"instead."));let ot=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,St=ot!==void 0?ot.length:0,gt=0;U.morphAttributes.position!==void 0&&(gt=1),U.morphAttributes.normal!==void 0&&(gt=2),U.morphAttributes.color!==void 0&&(gt=3);let Dt,it,vt,At;if(J){let Rt=qn[J];Dt=Rt.vertexShader,it=Rt.fragmentShader}else{Dt=h.vertexShader,it=h.fragmentShader;let Rt=o.getVertexShaderStage(h),se=o.getFragmentShaderStage(h);o.update(h,Rt,se),vt=Rt.id,At=se.id}let Ht=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=A.isInstancedMesh===!0,Y=A.isBatchedMesh===!0,st=!!h.map,wt=!!h.matcap,Lt=!!O,It=Lt&&O.isPMREMTexture===!0,Nt=!!h.aoMap,G=!!h.lightMap,ht=!!h.bumpMap&&h.wireframe===!1,ct=!!h.normalMap,bt=!!h.displacementMap,ut=!!h.emissiveMap,pt=!!h.metalnessMap,zt=!!h.roughnessMap,Xt=h.anisotropy>0,z=h.clearcoat>0,pe=h.diffuseRoughness>0,te=h.dispersion>0,de=h.retroreflectivity>0,_t=h.iridescence>0,ge=h.sheen>0,Gt=h.transmission>0,P=Xt&&!!h.anisotropyMap,y=z&&!!h.clearcoatMap,m=z&&!!h.clearcoatNormalMap,D=z&&!!h.clearcoatRoughnessMap,B=pe&&!!h.diffuseRoughnessMap,H=_t&&!!h.iridescenceMap,rt=_t&&!!h.iridescenceThicknessMap,K=ge&&!!h.sheenColorMap,X=ge&&!!h.sheenRoughnessMap,$=!!h.specularMap,at=!!h.specularColorMap,mt=!!h.specularIntensityMap,L=Gt&&!!h.transmissionMap,Z=Gt&&!!h.thicknessMap,lt=!!h.gradientMap,dt=!!h.alphaMap,xt=h.alphaTest>0,yt=!!h.alphaHash,Yt=!!h.extensions,ft=Gn;h.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ie=It?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,kt={shaderID:J,shaderType:h.type,shaderName:h.name,vertexShader:Dt,fragmentShader:it,defines:h.defines,customVertexShaderID:vt,customFragmentShaderID:At,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:et,batching:Y,batchingColor:Y&&A._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&A.instanceColor!==null,instancingMorph:Vt&&A.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:st,matcap:wt,envMap:Lt,envMapMode:Lt&&O.mapping,envMapPMREM:It,envMapMaxLod:It?ie.length-1:null,envMapSize:It?ie[0].width:null,aoMap:Nt,lightMap:G,bumpMap:ht,normalMap:ct,displacementMap:bt,emissiveMap:ut,normalMapObjectSpace:ct&&h.normalMapType===Ku,normalMapTangentSpace:ct&&h.normalMapType===So,packedNormalMap:ct&&h.normalMapType===So&&Ig(h.normalMap.format),metalnessMap:pt,roughnessMap:zt,anisotropy:Xt,anisotropyMap:P,clearcoat:z,clearcoatMap:y,clearcoatNormalMap:m,clearcoatRoughnessMap:D,diffuseRoughness:pe,diffuseRoughnessMap:B,dispersion:te,retroreflection:de,iridescence:_t,iridescenceMap:H,iridescenceThicknessMap:rt,sheen:ge,sheenColorMap:K,sheenRoughnessMap:X,specularMap:$,specularColorMap:at,specularIntensityMap:mt,transmission:Gt,transmissionMap:L,thicknessMap:Z,gradientMap:lt,opaque:h.transparent===!1&&h.blending===ys&&h.alphaToCoverage===!1,alphaMap:dt,alphaTest:xt,alphaHash:yt,combine:h.combine,mapUv:st&&p(h.map.channel),aoMapUv:Nt&&p(h.aoMap.channel),lightMapUv:G&&p(h.lightMap.channel),bumpMapUv:ht&&p(h.bumpMap.channel),normalMapUv:ct&&p(h.normalMap.channel),displacementMapUv:bt&&p(h.displacementMap.channel),emissiveMapUv:ut&&p(h.emissiveMap.channel),metalnessMapUv:pt&&p(h.metalnessMap.channel),roughnessMapUv:zt&&p(h.roughnessMap.channel),anisotropyMapUv:P&&p(h.anisotropyMap.channel),clearcoatMapUv:y&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:m&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:H&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(h.sheenRoughnessMap.channel),specularMapUv:$&&p(h.specularMap.channel),specularColorMapUv:at&&p(h.specularColorMap.channel),specularIntensityMapUv:mt&&p(h.specularIntensityMap.channel),transmissionMapUv:L&&p(h.transmissionMap.channel),thicknessMapUv:Z&&p(h.thicknessMap.channel),alphaMapUv:dt&&p(h.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ct||Xt),vertexNormals:!!U.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(st||dt),fog:!!I,useFog:h.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||U.attributes.normal===void 0&&ct===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:gt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:st&&h.map.isVideoTexture===!0&&ce.getTransfer(h.map.colorSpace)===_e,decodeVideoTextureEmissive:ut&&h.emissiveMap.isVideoTexture===!0&&ce.getTransfer(h.emissiveMap.colorSpace)===_e,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Fe,flipSided:h.side===an,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Yt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&h.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function S(h){let v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(let E in h.defines)v.push(E),v.push(h.defines[E]);return h.isRawShaderMaterial===!1&&(g(v,h),_(v,h)),v.push(h.customProgramCacheKey),v.join()}function g(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapPMREM),h.push(v.envMapMaxLod),h.push(v.envMapSize),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.diffuseRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.numSunLights),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numSunLightShadows),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbeGrids),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function _(h,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function T(h){let v=d[h.type],E;if(v){let b=qn[v];E=uh.clone(b.uniforms)}else E=h.uniforms;return E}function F(h,v){let E=u.get(v);return E!==void 0?++E.usedTimes:(E=new Cg(i,v,h,s),c.push(E),u.set(v,E)),E}function R(h){if(--h.usedTimes===0){let v=c.indexOf(h);c[v]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function C(h){o.remove(h)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:T,acquireProgram:F,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:w}}function Dg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,x,S,g,_){let T=i[t];return T===void 0?(T={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:_},i[t]=T):(T.id=d.id,T.object=d,T.geometry=p,T.material=x,T.materialVariant=a(d),T.groupOrder=S,T.renderOrder=d.renderOrder,T.z=g,T.group=_),t++,T}function l(d,p,x,S,g,_,T){T.reversedDepth===!0&&(g=-g);let F=o(d,p,x,S,g,_);x.transmission>0?n.push(F):x.transparent===!0?s.push(F):e.push(F)}function c(d,p,x,S,g,_){let T=o(d,p,x,S,g,_);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):e.unshift(T)}function u(d,p){e.length>1&&e.sort(d||Ng),n.length>1&&n.sort(p||Ph),s.length>1&&s.sort(p||Ph)}function f(){for(let d=t,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Ug(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ih,i.set(n,[a])):s>=r.length?(a=new Ih,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new jt};break;case"SpotLight":e={position:new W,direction:new W,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bg=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i){let t=new Fg,e=Og(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new he,a=new he;function o(c){let u=0,f=0,d=0,p=0,x=0,S=0,g=0,_=0,T=0,F=0,R=0,C=0,w=0,h=0,v=0,E=0;c.sort(zg);for(let A=0,N=c.length;A<N;A++){let I=c[A],U=I.color,V=I.intensity,j=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ri?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*V,f+=U.g*V,d+=U.b*V;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,ot=e.get(I);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[x]=ot,n.sunShadowMap[x]=O;let St=et.getViewportCount();for(let gt=0;gt<St;gt++)n.sunShadowMatrix[S+gt]=et.getMatrix(gt),n.sunShadowCascade[S+gt]=et._cascadeData[gt];S+=St,x++}n.sun[p]=J,p++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,ot=e.get(I);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.directionalShadow[g]=ot,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=I.shadow.matrix,C++}n.directional[g]=J,g++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(U).multiplyScalar(V),J.distance=j,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[T]=J;let et=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,et.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[T]=et.matrix,I.castShadow){let ot=e.get(I);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.spotShadow[T]=ot,n.spotShadowMap[T]=O,h++}T++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(U).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[F]=J,F++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let et=I.shadow,ot=e.get(I);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,ot.shadowCameraNear=et.camera.near,ot.shadowCameraFar=et.camera.far,n.pointShadow[_]=ot,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=I.shadow.matrix,w++}n.point[_]=J,_++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[R]=J,R++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let b=n.hash;(b.sunLength!==p||b.directionalLength!==g||b.pointLength!==_||b.spotLength!==T||b.rectAreaLength!==F||b.hemiLength!==R||b.numSunShadows!==x||b.numDirectionalShadows!==C||b.numPointShadows!==w||b.numSpotShadows!==h||b.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=T,n.rectArea.length=F,n.point.length=_,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,b.sunLength=p,b.directionalLength=g,b.pointLength=_,b.spotLength=T,b.rectAreaLength=F,b.hemiLength=R,b.numSunShadows=x,b.numDirectionalShadows=C,b.numPointShadows=w,b.numSpotShadows=h,b.numSpotMaps=v,n.version=Bg++)}function l(c,u){let f=0,d=0,p=0,x=0,S=0,g=0,_=u.matrixWorldInverse;for(let T=0,F=c.length;T<F;T++){let R=c[T];if(R.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(_),f++}else if(R.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(R.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),x++}else if(R.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(R.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(R.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(_),p++}else if(R.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Lh(i){let t=new kg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lh(i),t.set(s,[o])):r>=a.length?(o=new Lh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Xg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Dh=new he,xr=new W,ac=new W;function qg(i,t,e){let n=new Si,s=new ee,r=new ee,a=new ve,o=new Sa,l=new ba,c={},u=e.maxTextureSize,f={[Vn]:an,[an]:Vn,[Fe]:Fe},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ce;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new xe(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let _=this.type;this.render=function(w,h,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ru&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki);let E=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=_!==this.type;I&&h.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=w.length;U<V;U++){let j=w[U],O=j.shadow;if(O===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();s.multiply(J),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,O.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=et,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===vs){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new fn(s.x,s.y,{format:Ri,type:gn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),O.map.texture.name=j.name+".shadowMap",O.map.depthTexture=new ii(s.x,s.y,mn),O.map.depthTexture.name=j.name+".shadowMapDepth",O.map.depthTexture.format=zn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Te,O.map.depthTexture.magFilter=Te}else j.isPointLight?(O.map=new yr(s.x),O.map.depthTexture=new js(s.x,Dn)):(O.map=new fn(s.x,s.y),O.map.depthTexture=new ii(s.x,s.y,Dn)),O.map.depthTexture.name=j.name+".shadowMap",O.map.depthTexture.format=zn,this.type===ki?(O.map.depthTexture.compareFunction=et?Zl:$l,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Te,O.map.depthTexture.magFilter=Te);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let ot=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();j.isPointLight!==!0&&O.updateMatrices(j,v);let St=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let gt=0;gt<ot;gt++){let Dt=O.getCamera(gt);if(j.isPointLight){let it=O.camera,vt=O.matrix,At=j.distance||it.far;At!==it.far&&(it.far=At,it.updateProjectionMatrix()),xr.setFromMatrixPosition(j.matrixWorld),it.position.copy(xr),ac.copy(it.position),ac.add(Wg[gt]),it.up.copy(Xg[gt]),it.lookAt(ac),it.updateMatrixWorld(),vt.makeTranslation(-xr.x,-xr.y,-xr.z),Dh.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dh,it.coordinateSystem,it.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(O.map),i.clear());let it=O.getViewport(gt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(a)}n=O.getFrustum(gt),R(h,v,Dt,j,St,this.type)}O.isPointLightShadow!==!0&&this.type===vs&&T(O,v),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,A)};function T(w,h){let v=t.update(S);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:Ri,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(h,null,v,d,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(h,null,v,p,S,null)}function F(w,h,v,E){let b=null,A=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=v.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let N=b.uuid,I=h.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let V=U[I];V===void 0&&(V=b.clone(),U[I]=V,h.addEventListener("dispose",C)),b=V}if(b.visible=h.visible,b.wireframe=h.wireframe,E===vs?b.side=h.shadowSide!==null?h.shadowSide:h.side:b.side=h.shadowSide!==null?h.shadowSide:f[h.side],b.alphaMap=h.alphaMap,b.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,b.map=h.map,b.clipShadows=h.clipShadows,b.clippingPlanes=h.clippingPlanes,b.clipIntersection=h.clipIntersection,b.displacementMap=h.displacementMap,b.displacementScale=h.displacementScale,b.displacementBias=h.displacementBias,b.wireframeLinewidth=h.wireframeLinewidth,b.linewidth=h.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=v}return b}function R(w,h,v,E,b,A){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===vs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let U=t.update(w),V=w.material;if(Array.isArray(V)){let j=U.groups;for(let O=0,J=j.length;O<J;O++){let et=j[O],ot=V[et.materialIndex];if(ot&&ot.visible){let St=F(w,ot,E,A);w.onBeforeShadow(i,w,h,v,U,St,et),i.renderBufferDirect(v,null,U,St,w,et),w.onAfterShadow(i,w,h,v,U,St,et)}}}else if(V.visible){let j=F(w,V,E,A);w.onBeforeShadow(i,w,h,v,U,j,null),i.renderBufferDirect(v,null,U,j,w,null),w.onAfterShadow(i,w,h,v,U,j,null)}}let I=w.children;for(let U=0,V=I.length;U<V;U++)R(I[U],h,v,E,b,A)}function C(w){w.target.removeEventListener("dispose",C);for(let v in c){let E=c[v],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function Yg(i,t){function e(){let L=!1,Z=new ve,lt=null,dt=new ve(0,0,0,0);return{setMask:function(xt){lt!==xt&&!L&&(i.colorMask(xt,xt,xt,xt),lt=xt)},setLocked:function(xt){L=xt},setClear:function(xt,yt,Yt,ft,ie){ie===!0&&(xt*=ft,yt*=ft,Yt*=ft),Z.set(xt,yt,Yt,ft),dt.equals(Z)===!1&&(i.clearColor(xt,yt,Yt,ft),dt.copy(Z))},reset:function(){L=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,lt=null,dt=null,xt=null;return{setReversed:function(yt){if(Z!==yt){let Yt=t.get("EXT_clip_control");yt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Z=yt;let ft=xt;xt=null,this.setClear(ft)}},getReversed:function(){return Z},setTest:function(yt){yt?Mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(yt){lt!==yt&&!L&&(i.depthMask(yt),lt=yt)},setFunc:function(yt){if(Z&&(yt=lh[yt]),dt!==yt){switch(yt){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=yt}},setLocked:function(yt){L=yt},setClear:function(yt){xt!==yt&&(xt=yt,Z&&(yt=1-yt),i.clearDepth(yt))},reset:function(){L=!1,lt=null,dt=null,xt=null,Z=!1}}}function s(){let L=!1,Z=null,lt=null,dt=null,xt=null,yt=null,Yt=null,ft=null,ie=null;return{setTest:function(kt){L||(kt?Mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(kt){Z!==kt&&!L&&(i.stencilMask(kt),Z=kt)},setFunc:function(kt,Rt,se){(lt!==kt||dt!==Rt||xt!==se)&&(i.stencilFunc(kt,Rt,se),lt=kt,dt=Rt,xt=se)},setOp:function(kt,Rt,se){(yt!==kt||Yt!==Rt||ft!==se)&&(i.stencilOp(kt,Rt,se),yt=kt,Yt=Rt,ft=se)},setLocked:function(kt){L=kt},setClear:function(kt){ie!==kt&&(i.clearStencil(kt),ie=kt)},reset:function(){L=!1,Z=null,lt=null,dt=null,xt=null,yt=null,Yt=null,ft=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,x=[],S=null,g=!1,_=null,T=null,F=null,R=null,C=null,w=null,h=null,v=new jt(0,0,0),E=0,b=!1,A=null,N=null,I=null,U=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(et)[1]),O=J>=1):et.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),O=J>=2);let ot=null,St={},gt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),it=new ve().fromArray(gt),vt=new ve().fromArray(Dt);function At(L,Z,lt,dt){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(L,yt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<lt;Yt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Z+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Ht={};Ht[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(hs),ct(!1),bt(Rl),Mt(i.CULL_FACE),G(Hi);function Mt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Vt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Y(L,Z){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[L]===Z?!1:(i.bindFramebuffer(L,Z),d[L]=Z,!0)}function st(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function wt(L,Z){let lt=x,dt=!1;if(L){lt=p.get(Z),lt===void 0&&(lt=[],p.set(Z,lt));let xt=L.textures;if(lt.length!==xt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Yt=xt.length;yt<Yt;yt++)lt[yt]=i.COLOR_ATTACHMENT0+yt;lt.length=xt.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function Lt(L){return S!==L?(i.useProgram(L),S=L,!0):!1}let It={[Vi]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};It[Lu]=i.MIN,It[Du]=i.MAX;let Nt={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(L,Z,lt,dt,xt,yt,Yt,ft,ie,kt){if(L===Hi){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),L!==Cu){if(L!==_||kt!==b){if((T!==Vi||C!==Vi)&&(i.blendEquation(i.FUNC_ADD),T=Vi,C=Vi),kt)switch(L){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}F=null,R=null,w=null,h=null,v.set(0,0,0),E=0,_=L,b=kt}return}xt=xt||Z,yt=yt||lt,Yt=Yt||dt,(Z!==T||xt!==C)&&(i.blendEquationSeparate(It[Z],It[xt]),T=Z,C=xt),(lt!==F||dt!==R||yt!==w||Yt!==h)&&(i.blendFuncSeparate(Nt[lt],Nt[dt],Nt[yt],Nt[Yt]),F=lt,R=dt,w=yt,h=Yt),(ft.equals(v)===!1||ie!==E)&&(i.blendColor(ft.r,ft.g,ft.b,ie),v.copy(ft),E=ie),_=L,b=!1}function ht(L,Z){L.side===Fe?Vt(i.CULL_FACE):Mt(i.CULL_FACE);let lt=L.side===an;Z&&(lt=!lt),ct(lt),L.blending===ys&&L.transparent===!1?G(Hi):G(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;o.setTest(dt),dt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(L){A!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),A=L)}function bt(L){L!==wu?(Mt(i.CULL_FACE),L!==N&&(L===Rl?i.cullFace(i.BACK):L===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),N=L}function ut(L){L!==I&&(O&&i.lineWidth(L),I=L)}function pt(L,Z,lt){L?(Mt(i.POLYGON_OFFSET_FILL),(U!==Z||V!==lt)&&(U=Z,V=lt,a.getReversed()&&(Z=-Z,lt=-lt),i.polygonOffset(Z,lt))):Vt(i.POLYGON_OFFSET_FILL)}function zt(L){L?Mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Xt(L){L===void 0&&(L=i.TEXTURE0+j-1),ot!==L&&(i.activeTexture(L),ot=L)}function z(L,Z,lt){lt===void 0&&(ot===null?lt=i.TEXTURE0+j-1:lt=ot);let dt=St[lt];dt===void 0&&(dt={type:void 0,texture:void 0},St[lt]=dt),(dt.type!==L||dt.texture!==Z)&&(ot!==lt&&(i.activeTexture(lt),ot=lt),i.bindTexture(L,Z||Ht[L]),dt.type=L,dt.texture=Z)}function pe(){let L=St[ot];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function _t(){try{i.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function ge(){try{i.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function P(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function y(){try{i.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function m(){try{i.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function D(){try{i.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function B(){try{i.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function H(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function rt(L,Z){f[L]!==Z&&(i.pixelStorei(L,Z),f[L]=Z)}function K(L){it.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),it.copy(L))}function X(L){vt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),vt.copy(L))}function $(L,Z){let lt=c.get(Z);lt===void 0&&(lt=new WeakMap,c.set(Z,lt));let dt=lt.get(L);dt===void 0&&(dt=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,dt,dt),lt.set(L,dt))}function at(L,Z,lt){let xt=c.get(Z).get(L);l[xt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,lt),l[xt]=lt)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ot=null,St={},d={},l={},p=new WeakMap,x=[],S=null,g=!1,_=null,T=null,F=null,R=null,C=null,w=null,h=null,v=new jt(0,0,0),E=0,b=!1,A=null,N=null,I=null,U=null,V=null,it.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Vt,bindFramebuffer:Y,getBoundFramebuffer:st,drawBuffers:wt,useProgram:Lt,setBlending:G,setMaterial:ht,setFlipSided:ct,setCullFace:bt,setLineWidth:ut,setPolygonOffset:pt,setScissorTest:zt,activeTexture:Xt,bindTexture:z,unbindTexture:pe,compressedTexImage2D:te,compressedTexImage3D:de,texImage2D:D,texImage3D:B,pixelStorei:rt,getParameter:H,updateUBOMapping:$,uniformBlockBinding:at,texStorage2D:y,texStorage3D:m,texSubImage2D:_t,texSubImage3D:ge,compressedTexSubImage2D:Gt,compressedTexSubImage3D:P,scissor:K,viewport:X,reset:mt}}function $g(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,f=new Set,d,p=new WeakMap,x=new Set,S=new FinalizationRegistry(y=>x.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,m){return g?new OffscreenCanvas(y,m):Gs("canvas")}function T(y,m,D){let B=1,H=P(y);if((H.width>D||H.height>D)&&(B=D/Math.max(H.width,H.height)),B<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let rt=Math.floor(B*H.width),K=Math.floor(B*H.height);d===void 0&&(d=_(rt,K));let X=m?_(rt,K):d;return X.width=rt,X.height=K,X.getContext("2d").drawImage(y,0,0,rt,K),$t("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+rt+"x"+K+")."),X}else return"data"in y&&$t("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),y;return y}function F(y){return y.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function R(y){i.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,m,D,B,H,rt=!1){if(y!==null){if(i[y]!==void 0)return i[y];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let K;B&&(K=t.get("EXT_texture_norm16"),K||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=m;if(m===i.RED&&(D===i.FLOAT&&(X=i.R32F),D===i.HALF_FLOAT&&(X=i.R16F),D===i.UNSIGNED_BYTE&&(X=i.R8),D===i.UNSIGNED_SHORT&&K&&(X=K.R16_EXT),D===i.SHORT&&K&&(X=K.R16_SNORM_EXT)),m===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.R8UI),D===i.UNSIGNED_SHORT&&(X=i.R16UI),D===i.UNSIGNED_INT&&(X=i.R32UI),D===i.BYTE&&(X=i.R8I),D===i.SHORT&&(X=i.R16I),D===i.INT&&(X=i.R32I)),m===i.RG&&(D===i.FLOAT&&(X=i.RG32F),D===i.HALF_FLOAT&&(X=i.RG16F),D===i.UNSIGNED_BYTE&&(X=i.RG8),D===i.UNSIGNED_SHORT&&K&&(X=K.RG16_EXT),D===i.SHORT&&K&&(X=K.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RG8UI),D===i.UNSIGNED_SHORT&&(X=i.RG16UI),D===i.UNSIGNED_INT&&(X=i.RG32UI),D===i.BYTE&&(X=i.RG8I),D===i.SHORT&&(X=i.RG16I),D===i.INT&&(X=i.RG32I)),m===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RGB8UI),D===i.UNSIGNED_SHORT&&(X=i.RGB16UI),D===i.UNSIGNED_INT&&(X=i.RGB32UI),D===i.BYTE&&(X=i.RGB8I),D===i.SHORT&&(X=i.RGB16I),D===i.INT&&(X=i.RGB32I)),m===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),D===i.UNSIGNED_INT&&(X=i.RGBA32UI),D===i.BYTE&&(X=i.RGBA8I),D===i.SHORT&&(X=i.RGBA16I),D===i.INT&&(X=i.RGBA32I)),m===i.RGB&&(D===i.UNSIGNED_SHORT&&K&&(X=K.RGB16_EXT),D===i.SHORT&&K&&(X=K.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),m===i.RGBA){let $=rt?Vs:ce.getTransfer(H);D===i.FLOAT&&(X=i.RGBA32F),D===i.HALF_FLOAT&&(X=i.RGBA16F),D===i.UNSIGNED_BYTE&&(X=$===_e?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&K&&(X=K.RGBA16_EXT),D===i.SHORT&&K&&(X=K.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function h(y,m){let D;return y?m===null||m===Dn||m===Gi?D=i.DEPTH24_STENCIL8:m===mn?D=i.DEPTH32F_STENCIL8:m===Ms&&(D=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Dn||m===Gi?D=i.DEPTH_COMPONENT24:m===mn?D=i.DEPTH_COMPONENT32F:m===Ms&&(D=i.DEPTH_COMPONENT16),D}function v(y,m){return F(y)===!0||y.isFramebufferTexture&&y.minFilter!==Te&&y.minFilter!==Ve?Math.log2(Math.max(m.width,m.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?m.mipmaps.length:1}function E(y){let m=new WeakRef(y);n.get(y).__ref=m,x.add(m),S.register(y,m,m)}function b(y){let m=n.get(y).__ref;m!==void 0&&(x.delete(m),S.unregister(m))}function A(y){I(y.target)}function N(y){U(y.target)}function I(y){y.removeEventListener("dispose",A),b(y),j(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&f.delete(y)}function U(y){y.removeEventListener("dispose",N),b(y),J(y)}function V(){for(let y of x){let m=y.deref();m!==void 0&&(m.isRenderTarget===!0?U(m):I(m))}x.clear(),f.clear()}function j(y){let m=n.get(y);if(m.__webglInit===void 0)return;let D=y.source,B=p.get(D);if(B){let H=B[m.__cacheKey];H.usedTimes--,H.usedTimes===0&&O(y),Object.keys(B).length===0&&p.delete(D)}n.remove(y)}function O(y){let m=n.get(y);i.deleteTexture(m.__webglTexture);let D=y.source,B=p.get(D);delete B[m.__cacheKey],a.memory.textures--}function J(y){let m=n.get(y);m.__depthDisposeCallback&&m.__depthDisposeCallback();let D=y.depthTexture;if(D&&D.renderTarget===y&&I(D),y.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(m.__webglFramebuffer[H]))for(let rt=0;rt<m.__webglFramebuffer[H].length;rt++)i.deleteFramebuffer(m.__webglFramebuffer[H][rt]);else i.deleteFramebuffer(m.__webglFramebuffer[H]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[H])}else{if(Array.isArray(m.__webglFramebuffer))for(let H=0;H<m.__webglFramebuffer.length;H++)i.deleteFramebuffer(m.__webglFramebuffer[H]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let H=0;H<m.__webglColorRenderbuffer.length;H++)m.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[H]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let B=y.textures;for(let H=0,rt=B.length;H<rt;H++){let K=n.get(B[H]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[H])}n.remove(y)}let et=0;function ot(){et=0}function St(){return et}function gt(y){et=y}function Dt(){let y=et;return y>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,y}function it(y){let m=[];return m.push(y.wrapS),m.push(y.wrapT),m.push(y.wrapR||0),m.push(y.magFilter),m.push(y.minFilter),m.push(y.anisotropy),m.push(y.internalFormat),m.push(y.format),m.push(y.type),m.push(y.generateMipmaps),m.push(y.mipmapsAutoUpdate),m.push(y.premultiplyAlpha),m.push(y.flipY),m.push(y.unpackAlignment),m.push(y.colorSpace),m.join()}function vt(y,m){let D=n.get(y);if(y.isVideoTexture&&ge(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&D.__version!==y.version){let B=y.image;if(B===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{G(D,y,m);return}}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+m)}function At(y,m){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){G(D,y,m);return}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+m)}function Ht(y,m){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){G(D,y,m);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+m)}function Mt(y,m){let D=n.get(y);if(y.version>0&&D.__version!==y.version){ht(D,y,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+m)}let Vt={[pa]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Y={[Te]:i.NEAREST,[Oa]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Zu]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},st={[ju]:i.NEVER,[Jl]:i.ALWAYS,[th]:i.LESS,[$l]:i.LEQUAL,[eh]:i.EQUAL,[Zl]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function wt(y,m){let D=m.magFilter,B=m.minFilter;if(m.type===mn&&m.format!==zn&&m.format!==Wn&&t.has("OES_texture_float_linear")===!1&&((D!==Te||B!==Te&&B!==Oa)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Te,B=B!==Te&&B!==Ve&&m.mipmaps.length>0?Oa:Te),i.texParameteri(y,i.TEXTURE_WRAP_S,Vt[m.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Vt[m.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Vt[m.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Y[D]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Y[B]),m.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,st[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Te||m.minFilter!==Hl&&m.minFilter!==ri||m.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Lt(y,m){let D=!1;y.__webglInit===void 0&&(y.__webglInit=!0,m.addEventListener("dispose",A),E(m));let B=m.source,H=p.get(B);H===void 0&&(H={},p.set(B,H));let rt=it(m);if(rt!==y.__cacheKey){H[rt]===void 0&&(H[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),H[rt].usedTimes++;let K=H[y.__cacheKey];K!==void 0&&(H[y.__cacheKey].usedTimes--,K.usedTimes===0&&O(m)),y.__cacheKey=rt,y.__webglTexture=H[rt].texture}return D}function It(y,m,D){return Math.floor(Math.floor(y/D)/m)}function Nt(y,m,D,B){let rt=y.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,D,B,m.data);else{rt.sort((mt,L)=>mt.start-L.start);let K=0;for(let mt=1;mt<rt.length;mt++){let L=rt[K],Z=rt[mt],lt=L.start+L.count,dt=It(Z.start,m.width,4),xt=It(L.start,m.width,4);Z.start<=lt+1&&dt===xt&&It(Z.start+Z.count-1,m.width,4)===dt?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++K,rt[K]=Z)}rt.length=K+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let mt=0,L=rt.length;mt<L;mt++){let Z=rt[mt],lt=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),xt=lt%m.width,yt=Math.floor(lt/m.width),Yt=dt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Yt,ft,D,B,m.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function G(y,m,D){let B=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(B=i.TEXTURE_3D);let H=Lt(y,m),rt=m.source;e.bindTexture(B,y.__webglTexture,i.TEXTURE0+D);let K=n.get(rt);if(rt.version!==K.__version||H===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let ft=ce.getPrimaries(ce.workingColorSpace),ie=m.colorSpace===ai?null:ce.getPrimaries(m.colorSpace),kt=m.colorSpace===ai||ft===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let $=T(m.image,!1,s.maxTextureSize);$=Gt(m,$);let at=r.convert(m.format,m.colorSpace),mt=r.convert(m.type),L=w(m.internalFormat,at,mt,m.normalized,m.colorSpace,m.isVideoTexture);wt(B,m);let Z,lt=m.mipmaps,dt=m.isVideoTexture!==!0,xt=K.__version===void 0||H===!0,yt=rt.dataReady,Yt=v(m,$);if(m.isDepthTexture)L=h(m.format===Wn,m.type),xt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,at,mt,null));else if(m.isDataTexture)if(lt.length>0){dt&&xt&&e.texStorage2D(i.TEXTURE_2D,Yt,L,lt[0].width,lt[0].height);for(let ft=0,ie=lt.length;ft<ie;ft++)Z=lt[ft],dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,at,mt,Z.data):e.texImage2D(i.TEXTURE_2D,ft,L,Z.width,Z.height,0,at,mt,Z.data);m.generateMipmaps=!1}else dt?(xt&&e.texStorage2D(i.TEXTURE_2D,Yt,L,$.width,$.height),yt&&Nt(m,$,at,mt)):e.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,at,mt,$.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){dt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,L,lt[0].width,lt[0].height,$.depth);for(let ft=0,ie=lt.length;ft<ie;ft++)if(Z=lt[ft],m.format!==_n)if(at!==null)if(dt){if(yt)if(m.layerUpdates.size>0){let kt=sc(Z.width,Z.height,m.format,m.type);for(let Rt of m.layerUpdates){let se=Z.data.subarray(Rt*kt/Z.data.BYTES_PER_ELEMENT,(Rt+1)*kt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Rt,Z.width,Z.height,1,at,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,$.depth,at,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,L,Z.width,Z.height,$.depth,0,Z.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,$.depth,at,mt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,L,Z.width,Z.height,$.depth,0,at,mt,Z.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{dt&&xt&&e.texStorage2D(i.TEXTURE_2D,Yt,L,lt[0].width,lt[0].height);for(let ft=0,ie=lt.length;ft<ie;ft++)Z=lt[ft],m.format!==_n?at!==null?dt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,at,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,L,Z.width,Z.height,0,Z.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,at,mt,Z.data):e.texImage2D(i.TEXTURE_2D,ft,L,Z.width,Z.height,0,at,mt,Z.data)}else if(m.isDataArrayTexture)if(dt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,L,$.width,$.height,$.depth),yt)if(m.layerUpdates.size>0){let ft=sc($.width,$.height,m.format,m.type);for(let ie of m.layerUpdates){let kt=$.data.subarray(ie*ft/$.data.BYTES_PER_ELEMENT,(ie+1)*ft/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,at,mt,kt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,at,mt,$.data);else if(m.isData3DTexture)dt?(xt&&e.texStorage3D(i.TEXTURE_3D,Yt,L,$.width,$.height,$.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,at,mt,$.data);else if(m.isFramebufferTexture){if(xt)if(dt)e.texStorage2D(i.TEXTURE_2D,Yt,L,$.width,$.height);else{let ft=$.width,ie=$.height;for(let kt=0;kt<Yt;kt++)e.texImage2D(i.TEXTURE_2D,kt,L,ft,ie,0,at,mt,null),ft>>=1,ie>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ft){ft.appendChild($),f.add(m),ft.onpaint=se=>{let Ie=se.changedElements;for(let Tn of f)Ie.includes(Tn.image)&&(Tn.needsUpdate=!0)},ft.requestPaint();return}let ie;try{ie=ft.getElementImageDefaultSize($)}catch(se){if(se.name!=="InvalidStateError")throw se;ft.requestPaint();return}let kt=Math.ceil(ie.width),Rt=Math.ceil(ie.height);if(kt===0||Rt===0)return;(xt||y.__width!==kt||y.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=kt,y.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:kt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&xt){let ft=P(lt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,L,ft.width,ft.height)}for(let ft=0,ie=lt.length;ft<ie;ft++)Z=lt[ft],dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,at,mt,Z):e.texImage2D(i.TEXTURE_2D,ft,L,at,mt,Z);m.generateMipmaps=!1}else if(dt){if(xt){let ft=P($);e.texStorage2D(i.TEXTURE_2D,Yt,L,ft.width,ft.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,mt,$)}else e.texImage2D(i.TEXTURE_2D,0,L,at,mt,$);F(m)&&m.mipmapsAutoUpdate===!0&&R(B),K.__version=rt.version,m.onUpdate&&m.onUpdate(m)}y.__version=m.version}function ht(y,m,D){if(m.image.length!==6)return;let B=Lt(y,m),H=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+D);let rt=n.get(H);if(H.version!==rt.__version||B===!0){e.activeTexture(i.TEXTURE0+D);let K=ce.getPrimaries(ce.workingColorSpace),X=m.colorSpace===ai?null:ce.getPrimaries(m.colorSpace),$=m.colorSpace===ai||K===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let at=m.isCompressedTexture||m.image[0].isCompressedTexture,mt=m.image[0]&&m.image[0].isDataTexture,L=[];for(let Rt=0;Rt<6;Rt++)!at&&!mt?L[Rt]=T(m.image[Rt],!0,s.maxCubemapSize):L[Rt]=mt?m.image[Rt].image:m.image[Rt],L[Rt]=Gt(m,L[Rt]);let Z=L[0],lt=r.convert(m.format,m.colorSpace),dt=r.convert(m.type),xt=w(m.internalFormat,lt,dt,m.normalized,m.colorSpace),yt=m.isVideoTexture!==!0,Yt=rt.__version===void 0||B===!0,ft=H.dataReady,ie=v(m,Z);wt(i.TEXTURE_CUBE_MAP,m);let kt;if(m.isDepthTexture){if(xt=h(m.format===Wn,m.type),Yt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Z.width,Z.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,Z.width,Z.height,0,lt,dt,null)}else if(at){yt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,Z.width,Z.height);for(let Rt=0;Rt<6;Rt++){kt=L[Rt].mipmaps;for(let se=0;se<kt.length;se++){let Ie=kt[se];m.format!==_n?lt!==null?yt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Ie.width,Ie.height,lt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,xt,Ie.width,Ie.height,0,Ie.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Ie.width,Ie.height,lt,dt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,xt,Ie.width,Ie.height,0,lt,dt,Ie.data)}}}else{if(kt=m.mipmaps,yt&&Yt){kt.length>0&&ie++;let Rt=P(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(mt){yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,L[Rt].width,L[Rt].height,lt,dt,L[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,L[Rt].width,L[Rt].height,0,lt,dt,L[Rt].data);for(let se=0;se<kt.length;se++){let Tn=kt[se].image[Rt].image;yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,Tn.width,Tn.height,lt,dt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,xt,Tn.width,Tn.height,0,lt,dt,Tn.data)}}else{yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,lt,dt,L[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,lt,dt,L[Rt]);for(let se=0;se<kt.length;se++){let Ie=kt[se];yt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,lt,dt,Ie.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,xt,lt,dt,Ie.image[Rt])}}}F(m)&&m.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),rt.__version=H.version,m.onUpdate&&m.onUpdate(m)}y.__version=m.version}function ct(y,m,D,B,H,rt){let K=r.convert(D.format,D.colorSpace),X=r.convert(D.type),$=w(D.internalFormat,K,X,D.normalized,D.colorSpace),at=n.get(m),mt=n.get(D);if(mt.__renderTarget=m,!at.__hasExternalTextures){let L=Math.max(1,m.width>>rt),Z=Math.max(1,m.height>>rt);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?e.texImage3D(H,rt,$,L,Z,m.depth,0,K,X,null):e.texImage2D(H,rt,$,L,Z,0,K,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,H,mt.__webglTexture,0,de(m)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,H,mt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(y,m,D){if(i.bindRenderbuffer(i.RENDERBUFFER,y),m.depthBuffer){let B=m.depthTexture,H=B&&B.isDepthTexture?B.type:null,rt=h(m.stencilBuffer,H),K=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(m),rt,m.width,m.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(m),rt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,rt,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,y)}else{let B=m.textures;for(let H=0;H<B.length;H++){let rt=B[H],K=r.convert(rt.format,rt.colorSpace),X=r.convert(rt.type),$=w(rt.internalFormat,K,X,rt.normalized,rt.colorSpace);_t(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(m),$,m.width,m.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(m),$,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,$,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(y,m,D){let B=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(m.depthTexture);H.__renderTarget=m;let rt=B?m.depthTexture.image[0]:m.depthTexture.image;(!H.__webglTexture||rt.width!==m.width||rt.height!==m.height)&&(rt.width=m.width,rt.height=m.height,m.depthTexture.needsUpdate=!0),B?Mt(m.depthTexture,0):vt(m.depthTexture,0);let K=H.__webglTexture,X=de(m),$=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,at=m.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===zn)_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,K,0);else if(m.depthTexture.format===Wn)_t(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(y){let m=n.get(y),D=y.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==y.depthTexture){let B=y.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),B){let H=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,B.removeEventListener("dispose",H)};B.addEventListener("dispose",H),m.__depthDisposeCallback=H}m.__boundDepthTexture=B}if(y.depthTexture&&!m.__autoAllocateDepthBuffer)if(D)for(let B=0;B<6;B++)ut(m.__webglFramebuffer[B],y,B);else y.texture.mipmaps.length>0?ut(m.__webglFramebuffer[0],y,0):ut(m.__webglFramebuffer,y,0);else if(D){m.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[B]),m.__webglDepthbuffer[B]===void 0)m.__webglDepthbuffer[B]=i.createRenderbuffer(),bt(m.__webglDepthbuffer[B],y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=m.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,rt)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),bt(m.__webglDepthbuffer,y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(y,m,D){let B=n.get(y);m!==void 0&&ct(B.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&pt(y)}function Xt(y){let m=y.texture,D=n.get(y),B=n.get(m);y.addEventListener("dispose",N),E(y);let H=y.textures,rt=y.isWebGLCubeRenderTarget===!0,K=H.length>1;if(K||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=m.version,a.memory.textures++),rt){D.__webglFramebuffer=[];for(let X=0;X<6;X++)if(m.mipmaps.length>0){D.__webglFramebuffer[X]=[];for(let $=0;$<m.mipmaps.length;$++)D.__webglFramebuffer[X][$]=i.createFramebuffer()}else D.__webglFramebuffer[X]=i.createFramebuffer()}else{if(m.mipmaps.length>0){D.__webglFramebuffer=[];for(let X=0;X<m.mipmaps.length;X++)D.__webglFramebuffer[X]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(K)for(let X=0,$=H.length;X<$;X++){let at=n.get(H[X]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&_t(y)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let X=0;X<H.length;X++){let $=H[X];D.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[X]);let at=r.convert($.format,$.colorSpace),mt=r.convert($.type),L=w($.internalFormat,at,mt,$.normalized,$.colorSpace,y.isXRRenderTarget===!0),Z=de(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,D.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(D.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),wt(i.TEXTURE_CUBE_MAP,m);for(let X=0;X<6;X++)if(m.mipmaps.length>0)for(let $=0;$<m.mipmaps.length;$++)ct(D.__webglFramebuffer[X][$],y,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else ct(D.__webglFramebuffer[X],y,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);F(m)?R(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}else if(K){for(let X=0,$=H.length;X<$;X++){let at=H[X],mt=n.get(at),L=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(L=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,mt.__webglTexture),wt(L,at),ct(D.__webglFramebuffer,y,at,i.COLOR_ATTACHMENT0+X,L,0),F(at)&&R(L)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,B.__webglTexture),wt(X,m),m.mipmaps.length>0)for(let $=0;$<m.mipmaps.length;$++)ct(D.__webglFramebuffer[$],y,m,i.COLOR_ATTACHMENT0,X,$);else ct(D.__webglFramebuffer,y,m,i.COLOR_ATTACHMENT0,X,0);F(m)?R(X):m.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&pt(y)}function z(y){let m=y.textures;for(let D=0,B=m.length;D<B;D++){let H=m[D];if(F(H)&&H.mipmapsAutoUpdate===!0){let rt=C(y),K=n.get(H).__webglTexture;e.bindTexture(rt,K),R(rt),e.unbindTexture()}}}let pe=[];function te(y){if(y.samples>0){if(_t(y)===!1){let m=y.textures,D=y.width,B=y.height,H=i.COLOR_BUFFER_BIT,rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(y),X=m.length>1;if(X)for(let at=0;at<m.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let at=0;at<m.length;at++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let mt=n.get(m[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,D,B,0,0,D,B,H,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+at),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&pe.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<m.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let mt=n.get(m[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let m=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function de(y){return Math.min(s.maxSamples,y.samples)}function _t(y){let m=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function ge(y){let m=a.render.frame;u.get(y)!==m&&(u.set(y,m),y.update())}function Gt(y,m){let D=y.colorSpace,B=y.format,H=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||D!==Hs&&D!==ai&&(ce.getTransfer(D)===_e?(B!==_n||H!==on)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",D)),m}function P(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=ot,this.getTextureUnits=St,this.setTextureUnits=gt,this.setTexture2D=vt,this.setTexture2DArray=At,this.setTexture3D=Ht,this.setTextureCube=Mt,this.rebindTextures=zt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=_t,this.dispose=V}function Zg(i,t){function e(n,s=ai){let r,a=ce.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===_n)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===hr||n===dr||n===fr||n===pr)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===Ka||n===Qa||n===ja||n===mr||n===to)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===_o||n===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===yo||n===gr||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:Jg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,S=typeof XRWebGLBinding<"u",g=new pc,_={},T=e.getContextAttributes(),F=null,R=null,C=[],w=[],h=new ee,v=null,E=null,b=new nn;b.viewport=new ve;let A=new nn;A.viewport=new ve;let N=[b,A],I=new Fa,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let vt=C[it];return vt===void 0&&(vt=new _s,C[it]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(it){let vt=C[it];return vt===void 0&&(vt=new _s,C[it]=vt),vt.getGripSpace()},this.getHand=function(it){let vt=C[it];return vt===void 0&&(vt=new _s,C[it]=vt),vt.getHandSpace()};function j(it){let vt=w.indexOf(it.inputSource);if(vt===-1)return;let At=C[vt];At!==void 0&&(At.update(it.inputSource,it.frame,c||a),At.dispatchEvent({type:it.type,data:it.inputSource}))}function O(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let it=0;it<C.length;it++){let vt=w[it];vt!==null&&(w[it]=null,C[it].disconnect(vt))}U=null,V=null,g.reset();for(let it in _)delete _[it];if(t.setRenderTarget(F),p=null,d=null,f=null,s=null,R=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(h.width,h.height,!1),E!==null){let it=E.camera;it.fov=E.fov,it.zoom=E.zoom,it.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(h),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ht=null,Mt=null;T.depth&&(Mt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=T.stencil?Wn:zn,Ht=T.stencil?Gi:Dn);let Vt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new fn(d.textureWidth,d.textureHeight,{format:_n,type:on,depthTexture:new ii(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new fn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:on,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(it){for(let vt=0;vt<it.removed.length;vt++){let At=it.removed[vt],Ht=w.indexOf(At);Ht>=0&&(w[Ht]=null,C[Ht].disconnect(At))}for(let vt=0;vt<it.added.length;vt++){let At=it.added[vt],Ht=w.indexOf(At);if(Ht===-1){for(let Vt=0;Vt<C.length;Vt++)if(Vt>=w.length){w.push(At),Ht=Vt;break}else if(w[Vt]===null){w[Vt]=At,Ht=Vt;break}if(Ht===-1)break}let Mt=C[Ht];Mt&&Mt.connect(At)}}function et(it,vt){vt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(vt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let vt=it.near,At=it.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),I.near=A.near=b.near=vt,I.far=A.far=b.far=At,(U!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,V=I.far),I.layers.mask=it.layers.mask|6,b.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let Ht=it.parent,Mt=I.cameras;et(I,Ht);for(let Vt=0;Vt<Mt.length;Vt++)et(Mt[Vt],Ht);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),E===null&&it.isPerspectiveCamera&&(E={camera:it,fov:it.fov,zoom:it.zoom}),ot(it,I,Ht)};function ot(it,vt,At){At===null?it.matrix.copy(vt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(vt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(vt.projectionMatrix),it.projectionMatrixInverse.copy(vt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=_a*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(it){return _[it]};let St=null;function gt(it,vt){if(u=vt.getViewerPose(c||a),x=vt,u!==null){let At=u.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let Ht=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ht=!0);for(let st=0;st<At.length;st++){let wt=At[st],Lt=null;if(p!==null)Lt=p.getViewport(wt);else{let Nt=f.getViewSubImage(d,wt);Lt=Nt.viewport,st===0&&(t.setRenderTargetTextures(R,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(R))}let It=N[st];It===void 0&&(It=new nn,It.layers.enable(st),It.viewport=new ve,N[st]=It),It.matrix.fromArray(wt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(wt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(I.matrix.copy(It.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ht===!0&&I.cameras.push(It)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let st=f.getDepthInformation(At[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(Mt&&Mt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let st=0;st<At.length;st++){let wt=At[st].camera;if(wt){let Lt=_[wt];Lt||(Lt=new tr,_[wt]=Lt);let It=f.getCameraImage(wt);Lt.sourceTexture=It}}}}for(let At=0;At<C.length;At++){let Ht=w[At],Mt=C[At];Ht!==null&&Mt!==void 0&&Mt.update(Ht,vt,c||a)}St&&St(it,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}let Dt=new Nh;Dt.setAnimationLoop(gt),this.setAnimationLoop=function(it){St=it},this.dispose=function(){}}},Qg=new he,Wh=new Kt;Wh.set(-1,0,0,0,1,0,0,0,1);function jg(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,ec(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,T,F,R){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&p(g,_,R)):_.isMeshMatcapMaterial?(r(g,_),x(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),S(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,T,F):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===an&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===an&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let T=t.get(_),F=T.envMap,R=T.envMapRotation;F&&(g.envMap.value=F,g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(R)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wh),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,T,F){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*T,g.scale.value=F*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,T){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===an&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,_){_.matcap&&(g.matcap.value=_.matcap)}function S(g,_){let T=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={};function a(T,F){let R=F.program;n.uniformBlockBinding(T,R,s[T.id])}function o(T,F){let R=s[T.id];R===void 0&&(x(T),R=l(T),s[T.id]=R,T.addEventListener("dispose",g));let C=F.program;n.updateUBOMapping(T,C);let w=t.render.frame;r[T.id]!==w&&(c(T),r[T.id]=w)}function l(T){let F=i.createBuffer(),R=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function c(T){let F=s[T.id],R=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let w=0,h=R.length;w<h;w++){let v=R[w];if(Array.isArray(v))for(let E=0,b=v.length;E<b;E++)u(v[E],w,E,C);else u(v,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,F,R,C){if(d(T,F,R,C)===!0){let w=T.__offset,h=T.value;if(Array.isArray(h)){let v=0;for(let E=0;E<h.length;E++){let b=h[E],A=S(b,!0);f(b,T.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,T.__data)}}function f(T,F,R){typeof T=="number"||typeof T=="boolean"?F[R]=T:T.isMatrix3?(F[R]=T.elements[0],F[R+1]=T.elements[1],F[R+2]=T.elements[2],F[R+3]=0,F[R+4]=T.elements[3],F[R+5]=T.elements[4],F[R+6]=T.elements[5],F[R+7]=0,F[R+8]=T.elements[6],F[R+9]=T.elements[7],F[R+10]=T.elements[8],F[R+11]=0):ArrayBuffer.isView(T)?F.set(T.subarray(0,F.length-R),R):T.toArray(F,R)}function d(T,F,R,C){let w=T.value,h=F+"_"+R;if(Array.isArray(w)){C[h]===void 0&&(C[h]=[]);let v=C[h],E=!1;for(let b=0;b<w.length;b++)p(w[b],v,b)===!0&&(E=!0);return E}return p(w,C,h)}function p(T,F,R){if(F[R]===void 0)return typeof T=="number"||typeof T=="boolean"?F[R]=T:ArrayBuffer.isView(T)?F[R]=T.slice():F[R]=T.clone(),!0;{let C=F[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return F[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function x(T){let F=T.uniforms,R=0,C=16;for(let h=0,v=F.length;h<v;h++){let E=Array.isArray(F[h])?F[h]:[F[h]];for(let b=0,A=E.length;b<A;b++){let N=E[b],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(F[h])||Array.isArray(N.value),V=R;for(let O=0,J=I.length;O<J;O++){let et=I[O],ot=S(et,U),St=R%C,gt=St%ot.boundary,Dt=St+gt;R+=gt,Dt!==0&&C-Dt<ot.storage&&(R+=C-Dt),O===0&&(V=R),R+=ot.storage}let j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((R-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let w=R%C;return w>0&&(R+=C-w),T.__size=R,T.__cache={},this}function S(T,F){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=16,R.storage=48):T.isMatrix4?(R.boundary=16,R.storage=64):T.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(R.boundary=16,R.storage=T.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",T),F===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function g(T){let F=T.target;F.removeEventListener("dispose",g),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:_}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function n_(){return Xn===null&&(Xn=new Js(e_,16,16,Ri,gn),Xn.name="DFG_LUT",Xn.minFilter=Ve,Xn.magFilter=Ve,Xn.wrapS=On,Xn.wrapT=On,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var Co=class{constructor(t={}){let{canvas:e=rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=on}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,g=new Set([Wa,Ga,Va]),_=new Set([on,Dn,Ms,Gi,za,ka]),T=new Uint32Array(4),F=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,h=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,N=null,I=null,U=null,V=null;this._outputColorSpace=He;let j=0,O=0,J=null,et=-1,ot=null,St=new ve,gt=new ve,Dt=null,it=new jt(0),vt=0,At=e.width,Ht=e.height,Mt=1,Vt=null,Y=null,st=new ve(0,0,At,Ht),wt=new ve(0,0,At,Ht),Lt=!1,It=new Si,Nt=new ya,G=!1,ht=!1,ct=new he,bt=new W,ut=new ve,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Xt(){return J===null?Mt:1}let z=n;function pe(M,k){return e.getContext(M,k)}let te,de,_t,ge,Gt,P,y,m,D,B,H,rt,K,X,$,at,mt,L,Z,lt,dt,xt,yt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let k="webgl2";if(z=pe(k,M),z===null)throw pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(M){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),qt("WebGLRenderer: "+M.message),M}function Yt(){te=new f0(z),te.init(),dt=new Zg(z,te),de=new n0(z,te,t,dt),_t=new Yg(z,te),de.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),I=z.createFramebuffer(),U=z.createFramebuffer(),V=z.createFramebuffer(),ge=new g0(z),Gt=new Dg,P=new $g(z,te,_t,Gt,de,dt,ge),y=new d0(b),m=new mf(z),xt=new t0(z,m),D=new p0(z,m,ge,xt),B=new x0(z,D,m,xt,ge),L=new _0(z,de,P),$=new i0(Gt),H=new Lg(b,y,te,de,xt,$),rt=new jg(b,Gt),K=new Ug,X=new Hg(te),mt=new jm(b,y,_t,B,x,l),at=new qg(b,B,de),yt=new t_(z,ge,de,_t),Z=new e0(z,te,ge),lt=new m0(z,te,ge),ge.programs=H.programs,b.capabilities=de,b.extensions=te,b.properties=Gt,b.renderLists=K,b.shadowMap=at,b.state=_t,b.info=ge}S!==on&&(E=new y0(S,e.width,e.height,o,s,r));let ft=new mc(b,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M===void 0||M===Mt||(Mt=M,this.setSize(At,Ht,!1))},this.getSize=function(M){return M.set(At,Ht)},this.setSize=function(M,k,nt=!0){if(ft.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}At=M,Ht=k,e.width=Math.floor(M*Mt),e.height=Math.floor(k*Mt),nt===!0&&(e.style.width=M+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(At*Mt,Ht*Mt).floor()},this.setDrawingBufferSize=function(M,k,nt){At=M,Ht=k,Mt=nt,e.width=Math.floor(M*nt),e.height=Math.floor(k*nt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(S===on){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(St)},this.getViewport=function(M){return M.copy(st)},this.setViewport=function(M,k,nt,Q){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,k,nt,Q),_t.viewport(St.copy(st).multiplyScalar(Xt()).round())},this.getScissor=function(M){return M.copy(wt)},this.setScissor=function(M,k,nt,Q){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,k,nt,Q),_t.scissor(gt.copy(wt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(M){_t.setScissorTest(Lt=M)},this.setOpaqueSort=function(M){Vt=M},this.setTransparentSort=function(M){Y=M},this.getClearColor=function(M){return M.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,nt=!0){let Q=0;if(M){let tt=!1;if(J!==null){let Et=J.texture.format;tt=g.has(Et)}if(tt){let Et=J.texture.type,Ut=_.has(Et),Tt=mt.getClearColor(),Pt=mt.getClearAlpha(),Wt=Tt.r,Jt=Tt.g,le=Tt.b;Ut?(T[0]=Wt,T[1]=Jt,T[2]=le,T[3]=Pt,z.clearBufferuiv(z.COLOR,0,T)):(F[0]=Wt,F[1]=Jt,F[2]=le,F[3]=Pt,z.clearBufferiv(z.COLOR,0,F))}else Q|=z.COLOR_BUFFER_BIT}k&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),E!==null&&E.dispose(),mt.dispose(),K.dispose(),X.dispose(),P.dispose(),Gt.dispose(),y.dispose(),B.dispose(),D.dispose(),xt.dispose(),yt.dispose(),H.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ac),ft.removeEventListener("sessionend",Rc),Ci.stop()};function ie(M){M.preventDefault(),jl("WebGLRenderer: Context Lost."),A=!0}function kt(){jl("WebGLRenderer: Context Restored."),A=!1;let M=ge.autoReset,k=at.enabled,nt=at.autoUpdate,Q=at.needsUpdate,tt=at.type;Yt(),ge.autoReset=M,at.enabled=k,at.autoUpdate=nt,at.needsUpdate=Q,at.type=tt}function Rt(M){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function se(M){let k=M.target;k.removeEventListener("dispose",se),Ie(k)}function Ie(M){Tn(M),Gt.remove(M)}function Tn(M){let k=Gt.get(M).programs;k!==void 0&&(k.forEach(function(nt){H.releaseProgram(nt)}),(M.isShaderMaterial||M.isNodeMaterial)&&H.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,nt,Q,tt,Et){k===null&&(k=pt);let Ut=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Tt=dd(M,k,nt,Q,tt);_t.setMaterial(Q,Ut);let Pt=nt.index,Wt=1;if(Q.wireframe===!0){if(Pt=D.getWireframeAttribute(nt),Pt===void 0)return;Wt=2}let Jt=nt.drawRange,le=nt.attributes.position,Bt=Jt.start*Wt,ae=(Jt.start+Jt.count)*Wt;Et!==null&&(Bt=Math.max(Bt,Et.start*Wt),ae=Math.min(ae,(Et.start+Et.count)*Wt)),Pt!==null?(Bt=Math.max(Bt,0),ae=Math.min(ae,Pt.count)):le!=null&&(Bt=Math.max(Bt,0),ae=Math.min(ae,le.count));let Ae=ae-Bt;if(Ae<0||Ae===1/0)return;xt.setup(tt,Q,Tt,nt,Pt);let Me,ye=Z;if(Pt!==null&&(Me=m.get(Pt),ye=lt,ye.setIndex(Me)),tt.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*Xt()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(tt.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),_t.setLineWidth(qe*Xt()),tt.isLineSegments?ye.setMode(z.LINES):tt.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else tt.isPoints?ye.setMode(z.POINTS):tt.isSprite&&ye.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ye.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let qe=tt._multiDrawStarts,Ft=tt._multiDrawCounts,tn=tt._multiDrawCount,me=Pt?m.get(Pt).bytesPerElement:1,Pi=Gt.get(Q).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)Pi.setValue(z,"_gl_DrawID",Ye),ye.render(qe[Ye]/me,Ft[Ye])}else if(tt.isInstancedMesh)ye.renderInstances(Bt,Ae,tt.count);else if(nt.isInstancedBufferGeometry){let qe=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ft=Math.min(nt.instanceCount,qe);ye.renderInstances(Bt,Ae,Ft)}else ye.render(Bt,Ae)};function wc(M,k,nt,Q){N!==null&&M.isNodeMaterial&&N.setObject(Q,M),G===!0&&$.setState(M,nt,!1),M.transparent===!0&&M.side===Fe&&M.forceSinglePass===!1?(M.side=an,M.needsUpdate=!0,Rs(M,k,Q),M.side=Vn,M.needsUpdate=!0,Rs(M,k,Q),M.side=Fe):Rs(M,k,Q)}this.compile=function(M,k,nt=null){nt===null&&(nt=M),N!==null&&N.renderStart(M,k,nt),w=X.get(nt),w.init(k),v.push(w),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),M!==nt&&M.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),ht=this.localClippingEnabled,G=$.init(this.clippingPlanes,ht),G===!0&&$.setGlobalState(this.clippingPlanes,k),N!==null&&at.render(w.state.shadowsArray,nt,k);let Q=new Set;return M.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Et=tt.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Tt=Et[Ut];wc(Tt,nt,k,tt),Q.add(Tt)}else wc(Et,nt,k,tt),Q.add(Et)}),w=v.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(M,k,nt=null){let Q=this.compile(M,k,nt);return new Promise(tt=>{function Et(){if(Q.forEach(function(Ut){let Pt=Gt.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&Q.delete(Ut)}),Q.size===0){tt(M);return}setTimeout(Et,10)}te.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Go=null;function ud(M){Go&&Go(M)}function Ac(){Ci.stop()}function Rc(){Ci.start()}let Ci=new Nh;Ci.setAnimationLoop(ud),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(M){Go=M,ft.setAnimationLoop(M),M===null?Ci.stop():Ci.start()},ft.addEventListener("sessionstart",Ac),ft.addEventListener("sessionend",Rc),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(M,k);let nt=ft.enabled===!0&&ft.isPresenting===!0,Q=E!==null&&(J===null||nt)&&E.begin(b,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,k,J),w=X.get(M,v.length),w.init(k),w.state.textureUnits=P.getTextureUnits(),v.push(w),ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Nt.setFromArrayCamera(k):It.setFromProjectionMatrix(ct,vn,k.reversedDepth),ht=this.localClippingEnabled,G=$.init(this.clippingPlanes,ht),C=K.get(M,h.length),C.init(),h.push(C),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ut=b.xr.getDepthSensingMesh();Ut!==null&&Wo(Ut,k,-1/0,b.sortObjects)}Wo(M,k,0,b.sortObjects),C.finish(),N!==null&&N.updateLights(w.state.lightsArray),b.sortObjects===!0&&C.sort(Vt,Y),zt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,zt&&mt.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),G===!0&&$.beginShadows();let tt=w.state.shadowsArray;if(at.render(tt,M,k),G===!0&&$.endShadows(),(Q&&E.hasRenderPass())===!1){let Ut=C.opaque,Tt=C.transmissive;if(w.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Tt.length>0)for(let Wt=0,Jt=Pt.length;Wt<Jt;Wt++){let le=Pt[Wt];Pc(Ut,Tt,M,le)}zt&&mt.render(M);for(let Wt=0,Jt=Pt.length;Wt<Jt;Wt++){let le=Pt[Wt];Cc(C,M,le,le.viewport)}}else Tt.length>0&&Pc(Ut,Tt,M,k),zt&&mt.render(M),Cc(C,M,k)}J!==null&&O===0&&(P.updateMultisampleRenderTarget(J),P.updateRenderTargetMipmap(J)),Q&&E.end(b),M.isScene===!0&&M.onAfterRender(b,M,k),xt.resetDefaultState(),et=-1,ot=null,v.pop(),v.length>0?(w=v[v.length-1],P.setTextureUnits(w.state.textureUnits),G===!0&&$.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,h.pop(),h.length>0?C=h[h.length-1]:C=null,N!==null&&N.renderEnd()};function Wo(M,k,nt,Q){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)nt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ut=k.isArrayCamera?Nt:It;if(!M.frustumCulled||M.intersectsFrustum(Ut)){Q&&ut.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ct);let Tt=B.update(M),Pt=M.material;Pt.visible&&C.push(M,Tt,Pt,nt,ut.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=k.isArrayCamera?Nt:It;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let Tt=B.update(M),Pt=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ut.copy(M.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ut.copy(Tt.boundingSphere.center)),ut.applyMatrix4(M.matrixWorld).applyMatrix4(ct)),Array.isArray(Pt)){let Wt=Tt.groups;for(let Jt=0,le=Wt.length;Jt<le;Jt++){let Bt=Wt[Jt],ae=Pt[Bt.materialIndex];ae&&ae.visible&&C.push(M,Tt,ae,nt,ut.z,Bt,k)}}else Pt.visible&&C.push(M,Tt,Pt,nt,ut.z,null,k)}}}let Et=M.children;for(let Ut=0,Tt=Et.length;Ut<Tt;Ut++)Wo(Et[Ut],k,nt,Q)}function Cc(M,k,nt,Q){let{opaque:tt,transmissive:Et,transparent:Ut}=M;w.setupLightsView(nt),G===!0&&$.setGlobalState(b.clippingPlanes,nt),Q&&_t.viewport(St.copy(Q)),tt.length>0&&Ar(tt,k,nt),Et.length>0&&Ar(Et,k,nt),Ut.length>0&&Ar(Ut,k,nt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Pc(M,k,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Bt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new fn(1,1,{generateMipmaps:!0,type:Bt?gn:on,minFilter:ri,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=w.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||St;Et.setSize(Ut.z*b.transmissionResolutionScale,Ut.w*b.transmissionResolutionScale);let Tt=b.getRenderTarget(),Pt=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(Et),b.getClearColor(it),vt=b.getClearAlpha(),vt<1&&b.setClearColor(16777215,.5),b.clear(),zt&&mt.render(nt);let Jt=b.toneMapping;b.toneMapping=Gn;let le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),G===!0&&$.setGlobalState(b.clippingPlanes,Q),Ar(M,nt,Q),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),te.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ae=0,Ae=k.length;ae<Ae;ae++){let Me=k[ae],{object:ye,geometry:qe,material:Ft,group:tn}=Me;if(Ft.side===Fe&&ye.layers.test(Q.layers)){let me=Ft.side;Ft.side=an,Ft.needsUpdate=!0,Ic(ye,nt,Q,qe,Ft,tn),Ft.side=me,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}b.setRenderTarget(Tt,Pt,Wt),b.setClearColor(it,vt),le!==void 0&&(Q.viewport=le),b.toneMapping=Jt}function Ar(M,k,nt){let Q=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,Et=M.length;tt<Et;tt++){let Ut=M[tt],{object:Tt,geometry:Pt,group:Wt}=Ut,Jt=Ut.material;Jt.allowOverride===!0&&Q!==null&&(Jt=Q),Tt.layers.test(nt.layers)&&Ic(Tt,k,nt,Pt,Jt,Wt)}}function Ic(M,k,nt,Q,tt,Et){N!==null&&tt.isNodeMaterial&&N.setObject(M,tt),M.onBeforeRender(b,k,nt,Q,tt,Et),M.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),tt.onBeforeRender(b,k,nt,Q,M,Et),tt.transparent===!0&&tt.side===Fe&&tt.forceSinglePass===!1?(tt.side=an,tt.needsUpdate=!0,b.renderBufferDirect(nt,k,Q,tt,M,Et),tt.side=Vn,tt.needsUpdate=!0,b.renderBufferDirect(nt,k,Q,tt,M,Et),tt.side=Fe):b.renderBufferDirect(nt,k,Q,tt,M,Et),M.onAfterRender(b,k,nt,Q,tt,Et)}function Lc(M){let k=0;for(let nt of M)nt.texture!==null&&k++;return k}function Rs(M,k,nt){k.isScene!==!0&&(k=pt);let Q=Gt.get(M),tt=w.state.lights,Et=w.state.shadowsArray,Ut=tt.state.version,Tt=H.getParameters(M,tt.state,Et,k,nt,w.state.lightProbeGridArray),Pt=H.getProgramCacheKey(Tt),Wt=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let Jt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=y.get(M.envMap||Q.environment,Jt),Q.envMapRotation=Q.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Wt===void 0&&(M.addEventListener("dispose",se),Wt=new Map,Q.programs=Wt,Q.programVariants=new Map);let le=Wt.get(Pt);if(le!==void 0){if(Q.currentProgram===le&&Q.lightsStateVersion===Ut)return Nc(M,Tt),le}else Tt.uniforms=H.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,nt,Tt),M.onBeforeCompile(Tt,b),le=H.acquireProgram(Tt,Pt),Wt.set(Pt,le),Q.uniforms=Tt.uniforms;let Bt=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Bt.clippingPlanes=$.uniform),Nc(M,Tt),Q.needsLights=pd(M),Q.lightsStateVersion=Ut,Q.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Lc(w.state.lightProbeGridArray),Q.currentProgram=le,Q.uniformsList=null,le}function hd(M,k,nt,Q,tt){let Et=Gt.get(M),Ut=Et.currentProgram.id+","+Q+","+tt,Tt=Et.programVariants.get(Ut);return Tt===void 0?(Tt=Rs(M,k,nt),Et.programVariants.set(Ut,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=Q,Et.toneMapping=tt),Tt}function Dc(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Ss.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function Nc(M,k){let nt=Gt.get(M);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function dd(M,k,nt,Q,tt){k.isScene!==!0&&(k=pt),P.resetTextureUnits();let Et=k.fog,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,Tt=J===null?b.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,Pt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Wt=y.get(Q.envMap||Ut,Pt),Jt=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,le=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!nt.morphAttributes.position,ae=!!nt.morphAttributes.normal,Ae=!!nt.morphAttributes.color,Me=Gn;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=b.toneMapping);let ye=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,qe=ye!==void 0?ye.length:0,Ft=Gt.get(Q),tn=w.state.lights;if(G===!0&&(ht===!0||M!==ot)){let be=M===ot&&Q.id===et;$.setState(Q,M,be)}let me=!1,Pi=!1;Q.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==tn.state.version||tt.isBatchedMesh&&Ft.batching===!1||!tt.isBatchedMesh&&Ft.batching===!0||tt.isBatchedMesh&&Ft.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ft.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ft.instancing===!1||!tt.isInstancedMesh&&Ft.instancing===!0||tt.isSkinnedMesh&&Ft.skinning===!1||!tt.isSkinnedMesh&&Ft.skinning===!0||tt.isInstancedMesh&&Ft.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ft.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ft.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ft.instancingMorph===!1&&tt.morphTexture!==null||Ft.envMap!==Wt||Q.fog===!0&&Ft.fog!==Et||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==$.numPlanes||Ft.numIntersection!==$.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==le||Ft.morphTargets!==Bt||Ft.morphNormals!==ae||Ft.morphColors!==Ae||Ft.morphTargetsCount!==qe||Ft.numLightProbeGrids!==Lc(w.state.lightProbeGridArray)?me=!0:(Ft.outputColorSpace!==Tt||Ft.toneMapping!==Me)&&(Pi=!0):(me=!0,Ft.__version=Q.version);let Ye=Ft.currentProgram;(me===!0||Pi===!0)&&(Ye=Pi===!0?hd(Q,k,tt,Tt,Me):Rs(Q,k,tt),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Ye,Ft));let Rr=!1,li=!1,Ii=!1,fe=Ye.getUniforms(),ze=Ft.uniforms;if(_t.useProgram(Ye.program)&&(Rr=!0,li=!0,Ii=!0),Q.id!==et&&(et=Q.id,li=!0),Rr||ot!==M){_t.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),fe.setValue(z,"projectionMatrix",M.projectionMatrix),fe.setValue(z,"viewMatrix",M.matrixWorldInverse);let Ne=fe.map.cameraPosition;Ne!==void 0&&Ne.setValue(z,bt.setFromMatrixPosition(M.matrixWorld)),de.logarithmicDepthBuffer&&fe.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&fe.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),ot!==M&&(ot=M,li=!0,Ii=!0)}if(Ft.needsLights&&(tn.state.sunShadowMap.length>0&&fe.setValue(z,"sunShadowMap",tn.state.sunShadowMap,P),tn.state.directionalShadowMap.length>0&&fe.setValue(z,"directionalShadowMap",tn.state.directionalShadowMap,P),tn.state.spotShadowMap.length>0&&fe.setValue(z,"spotShadowMap",tn.state.spotShadowMap,P),tn.state.pointShadowMap.length>0&&fe.setValue(z,"pointShadowMap",tn.state.pointShadowMap,P)),tt.isSkinnedMesh){fe.setOptional(z,tt,"bindMatrix"),fe.setOptional(z,tt,"bindMatrixInverse");let be=tt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),fe.setValue(z,"boneTexture",be.boneTexture,P))}tt.isBatchedMesh&&(fe.setOptional(z,tt,"batchingTexture"),fe.setValue(z,"batchingTexture",tt._matricesTexture,P),fe.setOptional(z,tt,"batchingIdTexture"),fe.setValue(z,"batchingIdTexture",tt._indirectTexture,P),fe.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&fe.setValue(z,"batchingColorTexture",tt._colorsTexture,P));let wn=nt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&L.update(tt,nt,Ye),(li||Ft.receiveShadow!==tt.receiveShadow)&&(Ft.receiveShadow=tt.receiveShadow,fe.setValue(z,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(ze.envMapIntensity.value=k.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=n_()),li){if(fe.setValue(z,"toneMappingExposure",b.toneMappingExposure),Ft.needsLights&&fd(ze,Ii),Et&&Q.fog===!0&&rt.refreshFogUniforms(ze,Et),rt.refreshMaterialUniforms(ze,Q,Mt,Ht,w.state.transmissionRenderTarget[M.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let be=R,Ne=0;for(let Nn of w.state.lightProbeGridArray)Nn.texture!==null&&(be.textures[Ne]=Nn.texture,be.min[Ne]=Nn.boundingBox.min,be.max[Ne]=Nn.boundingBox.max,be.resolution[Ne]=Nn.resolution,be.intensity[Ne]=Nn.intensity,Ne++);for(let Nn in be)be[Nn].length=Ne;ze.probesSH.value=be.textures,ze.probesMin.value=be.min,ze.probesMax.value=be.max,ze.probesResolution.value=be.resolution,ze.probesIntensity.value=be.intensity}Ss.upload(z,Dc(Ft),ze,P)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ss.upload(z,Dc(Ft),ze,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&fe.setValue(z,"center",tt.center),fe.setValue(z,"modelViewMatrix",tt.modelViewMatrix),fe.setValue(z,"normalMatrix",tt.normalMatrix),fe.setValue(z,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let be=Q.uniformsGroups;for(let Ne=0,Nn=be.length;Ne<Nn;Ne++){let Fc=be[Ne];yt.update(Fc,Ye),yt.bind(Fc,Ye)}}return Ye}function fd(M,k){M.ambientLightColor.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function pd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,k,nt){let Q=Gt.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=k,Gt.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let nt=Gt.get(M);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,nt=0){J=M,j=k,O=nt;let Q=null,tt=!1,Et=!1;if(M){let Tt=Gt.get(M);if(Tt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),St.copy(M.viewport),gt.copy(M.scissor),Dt=M.scissorTest,_t.viewport(St),_t.scissor(gt),_t.setScissorTest(Dt),et=-1;return}else if(Tt.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(Tt.__hasExternalTextures)P.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Jt=M.depthTexture;if(Tt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(M.width!==Jt.image.width||M.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let Pt=M.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let Wt=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?Q=Wt[k][nt]:Q=Wt[k],tt=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?Q=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?Q=Wt[nt]:Q=Wt,St.copy(M.viewport),gt.copy(M.scissor),Dt=M.scissorTest}else St.copy(st).multiplyScalar(Mt).round(),gt.copy(wt).multiplyScalar(Mt).round(),Dt=Lt;if(nt!==0&&(Q=I),_t.bindFramebuffer(z.FRAMEBUFFER,Q)&&_t.drawBuffers(M,Q),_t.viewport(St),_t.scissor(gt),_t.setScissorTest(Dt),tt){let Tt=Gt.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,nt)}else if(Et){let Tt=k;for(let Pt=0;Pt<M.textures.length;Pt++){let Wt=Gt.get(M.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Wt.__webglTexture,nt,Tt)}}else if(M!==null&&nt!==0){let Tt=Gt.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,nt)}et=-1};function Uc(M){let k=Gt.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=de.textureFormatReadable(M.format),k.__typeReadable=de.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,nt,Q,tt,Et,Ut,Tt=0){if(!(M&&M.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Wt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);try{let Jt=M.textures[Tt],le=Jt.format,Bt=Jt.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let ae=Uc(Jt);if(ae.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-Q&&nt>=0&&nt<=M.height-tt&&z.readPixels(k,nt,Q,tt,dt.convert(le),dt.convert(Bt),Et)}finally{_t.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(M,k,nt,Q,tt,Et,Ut,Tt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(k>=0&&k<=M.width-Q&&nt>=0&&nt<=M.height-tt){let Wt=_t.getBoundFramebuffer(z.READ_FRAMEBUFFER);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let Jt=M.textures[Tt],le=Jt.format,Bt=Jt.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let ae=Uc(Jt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(k,nt,Q,tt,dt.convert(le),dt.convert(Bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await oh(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ae),z.deleteSync(Me),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,nt=0){let Q=Math.pow(2,-nt),tt=Math.floor(M.image.width*Q),Et=Math.floor(M.image.height*Q),Ut=k!==null?k.x:0,Tt=k!==null?k.y:0;P.setTexture2D(M,0),_t.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Ut,Tt,tt,Et),_t.unbindTexture()},this.copyTextureToTexture=function(M,k,nt=null,Q=null,tt=0,Et=0){let Ut,Tt,Pt,Wt,Jt,le,Bt,ae,Ae,Me=M.isCompressedTexture?M.mipmaps[Et]:M.image;if(nt!==null)Ut=nt.max.x-nt.min.x,Tt=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Wt=nt.min.x,Jt=nt.min.y,le=nt.isBox3?nt.min.z:0;else{let fe=Math.pow(2,-tt);Ut=Math.floor(M.width*fe),Tt=Math.floor(M.height*fe),M.isDataArrayTexture?Pt=Me.depth:M.isData3DTexture?Pt=Math.floor(Me.depth*fe):Pt=1,Wt=0,Jt=0,le=0}Q!==null?(Bt=Q.x,ae=Q.y,Ae=Q.z):(Bt=0,ae=0,Ae=0);let ye=dt.convert(k.format),qe=dt.convert(k.type),Ft;k.isData3DTexture?(P.setTexture3D(k,0),Ft=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Ft=z.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Ft=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let tn=_t.getParameter(z.UNPACK_ROW_LENGTH),me=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),Pi=_t.getParameter(z.UNPACK_SKIP_PIXELS),Ye=_t.getParameter(z.UNPACK_SKIP_ROWS),Rr=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let li=M.isDataArrayTexture||M.isData3DTexture,Ii=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let fe=Gt.get(M),ze=Gt.get(k),wn=Gt.get(fe.__renderTarget),be=Gt.get(ze.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,wn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<Pt;Ne++)li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,tt,le+Ne),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(k).__webglTexture,Et,Ae+Ne)),z.blitFramebuffer(Wt,Jt,Wt+Ut,Jt+Tt,Bt,ae,Bt+Ut,ae+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||M.isRenderTargetTexture||Gt.has(M)){let fe=Gt.get(M),ze=Gt.get(k);_t.bindFramebuffer(z.READ_FRAMEBUFFER,U),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let wn=0;wn<Pt;wn++)li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.__webglTexture,tt,le+wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,tt),Ii?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.__webglTexture,Et,Ae+wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ze.__webglTexture,Et),tt!==0?z.blitFramebuffer(Wt,Jt,Wt+Ut,Jt+Tt,Bt,ae,Bt+Ut,ae+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Ii?z.copyTexSubImage3D(Ft,Et,Bt,ae,Ae+wn,Wt,Jt,Ut,Tt):z.copyTexSubImage2D(Ft,Et,Bt,ae,Wt,Jt,Ut,Tt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ii?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Ft,Et,Bt,ae,Ae,Ut,Tt,Pt,ye,qe,Me.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ft,Et,Bt,ae,Ae,Me.width,Me.height,Pt,ye,Me.data):z.texSubImage3D(Ft,Et,Bt,ae,Ae,Ut,Tt,Pt,ye,qe,Me):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Bt,ae,Ut,Tt,ye,qe,Me.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Bt,ae,Me.width,Me.height,ye,Me.data):z.texSubImage2D(z.TEXTURE_2D,Et,Bt,ae,Ut,Tt,ye,qe,Me);_t.pixelStorei(z.UNPACK_ROW_LENGTH,tn),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Pi),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,Rr),Et===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ft),_t.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),_t.unbindTexture()},this.resetState=function(){j=0,O=0,J=null,_t.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Se={liscio:0,travertino:1,noce:2,moquette:3,velluto:4,pelle:5,piazza:6,pannello:7,prato:8,tessuto:9,soffitto:10,facciata:11},Lo=new jt,Uo=i=>(Lo.set(i),[Lo.r,Lo.g,Lo.b]),Do=new W,No=new W,Xh=new Kt,ln=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}get nv(){return this.p.length/3}v(t,e,n,s){this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(n[0],n[1],n[2]),this.m.push(s[0],s[1],s[2],s[3])}quad(t,e,n,s,r,a=1){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],u=Math.hypot(...c)||1,f=c.map(x=>x/u),d=r.lin||(r.lin=Uo(r.col)),p=this.nv;return[t,e,n,s].forEach((x,S)=>this.v(x,f,d,[r.k||0,r.r??.8,r.met||0,Array.isArray(a)?a[S]:a])),this.i.push(p,p+1,p+2,p,p+2,p+3),this}box(t,e,n,s,r,a,o,l="xXyYzZ"){t>e&&([t,e]=[e,t]),r>a&&([r,a]=[a,r]);let c=(...u)=>this.quad(...u,o);return l.includes("X")&&c([e,n,a],[e,n,r],[e,s,r],[e,s,a]),l.includes("x")&&c([t,n,r],[t,n,a],[t,s,a],[t,s,r]),l.includes("Y")&&c([t,s,a],[e,s,a],[e,s,r],[t,s,r]),l.includes("y")&&c([t,n,r],[e,n,r],[e,n,a],[t,n,a]),l.includes("Z")&&c([t,n,a],[e,n,a],[e,s,a],[t,s,a]),l.includes("z")&&c([e,n,r],[t,n,r],[t,s,r],[e,s,r]),this}add(t,e,n,s){let r=this.nv,a=t.attributes.position,o=t.attributes.normal,l=n&&(n.lin||(n.lin=Uo(n.col)));Xh.getNormalMatrix(e);for(let c=0;c<a.count;c++)if(Do.fromBufferAttribute(a,c).applyMatrix4(e),No.fromBufferAttribute(o,c).applyMatrix3(Xh).normalize(),n)this.v(Do.toArray(),No.toArray(),l,[n.k||0,n.r??.8,n.met||0,s?s(Do,No):1]);else{let u=t.attributes.color,f=t.attributes.aMat;this.v(Do.toArray(),No.toArray(),[u.getX(c),u.getY(c),u.getZ(c)],[f.getX(c),f.getY(c),f.getZ(c),f.getW(c)])}if(t.index)for(let c of t.index.array)this.i.push(r+c);else for(let c=0;c<a.count;c++)this.i.push(r+c);return this}barra(t,e,n,s,r){let a=new W().subVectors(new W(...e),new W(...t)),o=a.length();return this.add(new We(n,s,o),new he().compose(new W((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),new Re().setFromUnitVectors(new W(0,0,1),a.normalize()),new W(1,1,1)),r)}arco(t,e,n,s,r,a,o,l,c,u=c,f=40){let d=(p,x,S)=>[t+p*Math.cos(x),S,e+p*Math.sin(x)];for(let p=0;p<f;p++){let x=r+(a-r)*p/f,S=r+(a-r)*(p+1)/f;this.quad(d(s,S,o),d(s,x,o),d(s,x,l),d(s,S,l),c),this.quad(d(n,x,o),d(n,S,o),d(n,S,l),d(n,x,l),c),this.quad(d(n,x,l),d(n,S,l),d(s,S,l),d(s,x,l),u)}return this.quad(d(n,r,o),d(n,r,l),d(s,r,l),d(s,r,o),c),this.quad(d(s,a,o),d(s,a,l),d(n,a,l),d(n,a,o),c),this}fine(){let t=new Ce,e=(n,s)=>new sn(new Float32Array(n),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aMat",e(this.m,4)),t.setIndex(this.nv>65535?new sn(new Uint32Array(this.i),1):new sn(new Uint16Array(this.i),1)),t}};function cn(i,t,e,n,{k:s=2,m:r=3,gonfio:a={}}={}){let o=[i/2,t/2,e/2],l=[],c=[],u=new Map,f=x=>{let S=x-n,g=[];for(let _=0;_<=s;_++)g.push(-S-n*Math.tan((1-_/s)*Math.PI/4));for(let _=1;_<r;_++)g.push(-S+2*S*_/r);for(let _=0;_<=s;_++)g.push(S+n*Math.tan(_/s*Math.PI/4));return g},d=[[0,1,2,1,"X"],[0,2,1,-1,"x"],[1,2,0,1,"Y"],[1,0,2,-1,"y"],[2,0,1,1,"Z"],[2,1,0,-1,"z"]];for(let[x,S,g,_,T]of d){let F=f(o[S]),R=f(o[g]),C=a[T]||0,w=[];for(let v of R)for(let E of F){let b=[0,0,0],A=[0,0,0];b[x]=_*o[x],b[S]=E,b[g]=v;for(let O=0;O<3;O++)A[O]=Math.max(-(o[O]-n),Math.min(o[O]-n,b[O]));let N=b.map((O,J)=>O-A[J]),I=Math.hypot(...N)||1,U=A.map((O,J)=>O+N[J]/I*n);if(C){let O=E/o[S],J=v/o[g];U[x]+=_*C*Math.max(1-O**4,0)*Math.max(1-J**4,0)}let V=U.map(O=>Math.round(O*1e4)).join(),j=u.get(V);j===void 0&&(j=l.length/3,l.push(...U),u.set(V,j)),w.push(j)}let h=F.length;for(let v=0;v<R.length-1;v++)for(let E=0;E<h-1;E++){let b=w[v*h+E],A=w[v*h+E+1],N=w[(v+1)*h+E+1],I=w[(v+1)*h+E];c.push(b,A,N,b,N,I)}}let p=new Ce;return p.setAttribute("position",new ue(l,3)),p.setIndex(c),p.computeVertexNormals(),p}var Qt=(i,t,e,n=0,s=0,r=0,a=1)=>new he().compose(new W(i,t,e),new Re().setFromEuler(new Ue(n,s,r,"YXZ")),Array.isArray(a)?new W(...a):new W(a,a,a));function qh(i){let t=new W,e=i.map(r=>({i:r.t.clone().invert(),e:r.e})),n=r=>{let a=r.y;for(let{i:o,e:l}of e){t.copy(r).applyMatrix4(o);let c=Math.abs(t.x)-l[0],u=Math.abs(t.y)-l[1],f=Math.abs(t.z)-l[2];a=Math.min(a,Math.hypot(Math.max(c,0),Math.max(u,0),Math.max(f,0))+Math.min(Math.max(c,u,f),0))}return a},s=new W;return(r,a)=>{let o=1;for(let l of[.03,.07,.14,.24])s.copy(a).multiplyScalar(l).add(r),o*=.35+.65*Math.min(Math.max(n(s)/l,0),1);return Math.max(o,.06)}}var i_={col:"#141210",r:.55};function Yh({passo:i,armW:t,vip:e},n){let s=e?i-.012:i-t+.01,r=n?{k:2,m:3}:{k:1,m:1},a={col:"#ffffff",k:e?Se.pelle:Se.velluto,r:e?.42:.92},o=new ln,l=e?[{e:[s/2,.14,.28],r:.03,t:Qt(0,.18,-.02),st:a},{e:[s/2,.1,.32],r:.075,t:Qt(0,.4,-.04,.05),st:a,g:{Y:.035}},{e:[s/2,.29,.085],r:.07,t:Qt(0,.68,.3,.2),st:a,g:{z:.045,Z:.012}},{e:[s/2-.006,.13,.095],r:.08,t:Qt(0,.97,.345,.12),st:a,g:{z:.03,Z:.014}}]:[{e:[s/2-.03,.13,.22],r:.02,t:Qt(0,.15,.02),st:i_},{e:[s/2-.005,.09,.28],r:.055,t:Qt(0,.37,-.03,.06),st:a,g:{Y:.03}},{e:[s/2,.345,.068],r:.055,t:Qt(0,.71,.3,.17),st:a,g:{Z:.012}},{e:[s/2-.035,.17,.05],r:.045,t:Qt(0,.55,.215,.17),st:a,g:{z:.03}},{e:[s/2-.035,.125,.05],r:.045,t:Qt(0,.865,.27,.17),st:a,g:{z:.03}}],c=qh(l);for(let u of l)o.add(cn(u.e[0]*2,u.e[1]*2,u.e[2]*2,u.r,{...r,gonfio:u.g}),u.t,u.st,c);return o.fine()}function $h({armW:i,vip:t},e){let n=e?{k:2,m:2}:{k:1,m:1},s=t?.15:i-.012,r={col:"#ffffff",k:t?Se.pelle:Se.velluto,r:t?.42:.92},a=new ln,o=[{e:[s/2,t?.3:.27,t?.36:.29],t:Qt(0,.33,-.03)}],l=qh(o);return a.add(cn(s,o[0].e[1]*2,o[0].e[2]*2,t?.06:.045,{...n,gonfio:{Y:.012}}),o[0].t,r,l),t||(a.add(new ke(.049,.049,.012,e?20:8),Qt(0,.612,-.22),{col:"#0b0a0a",r:.35}),e&&(a.add(new zi(.046,.006,6,20),Qt(0,.612+.006,-.22,Math.PI/2),{col:"#3a3632",r:.3,met:.8}),a.add(new Sn(.041,18),Qt(0,.612+.0075,-.22,-Math.PI/2),{col:"#020202",r:.6}))),a.fine()}var Ts={uT:{value:0},uAmbra:{value:new jt("#ffc08a")},uCasa:{value:new jt("#ffe6cd")},uCielo:{value:new jt("#e9e2da")}};function s_(i){let t=atob(i.b),e=i.g[0]*i.g[1]*i.g[2],n=or.toHalfFloat,s=Array.from({length:5},()=>new Uint16Array(e*4)),r=o=>t.charCodeAt(o),a=n(1);for(let o=0;o<e;o++){let l=o*20,c=[0,1,2,3].map(f=>(r(l+f)/255)**2*i.mx[f<3?0:1]),u=(r(l+19)/255)**2*i.mx[2];for(let f=0;f<4;f++){s[0][o*4+f]=n(c[f]);for(let d=0;d<3;d++)s[1+d][o*4+f]=n((r(l+4+d*4+f)-128)/127*c[f])}for(let f=0;f<3;f++)s[4][o*4+f]=n((r(l+16+f)-128)/127*u);s[4][o*4+3]=n(u)}return s.map(o=>{let l=new ms(o,...i.g);return l.format=_n,l.type=gn,l.minFilter=l.magFilter=Ve,l.needsUpdate=!0,l})}function Fo(i,t){let e=s_(i),n=i.max.map((s,r)=>s-i.min[r]);return{uV0:{value:e[0]},uVx:{value:e[1]},uVy:{value:e[2]},uVz:{value:e[3]},uVs:{value:e[4]},uInv:{value:t},uMin:{value:new W(...i.min)},uDim:{value:new W(...n)},uGuad:{value:new ve(1,1,1,1)},uBuio:{value:1},uSala:{value:0},uFilm:{value:null},uSch:{value:new ve},uTaglio:{value:new ee(0,1)},uVel:{value:new jt},uStrisce:{value:Array.from({length:12},()=>new W(0,-99,0))}}}var r_=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08;}
`;function ws(i,{seat:t=!1,lato:e=Vn}={}){let n=new er({vertexColors:!0,roughness:1,metalness:0,side:e,dithering:!0}),s=t?{uHover:{value:-1},uAlza:{value:0},uMappa:{value:0},uMia:{value:-1}}:{};return n.userData.u={...i,...s},n.customProgramCacheKey=()=>"lumina"+(t?"S":""),n.onBeforeCompile=r=>{Object.assign(r.uniforms,Ts,i,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat;varying vec4 vMat;varying vec3 vP,vNw,vO;
${t?"attribute float aStato;varying float vSt,vHo;uniform float uHover,uAlza,uMappa,uMia;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=aMat;vO=position;
${t?"vHo=float(gl_InstanceID)==uHover?uAlza:0.;transformed.y+=.09*vHo;vSt=aStato*uMappa;if(float(gl_InstanceID)==uMia)transformed*=0.;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.);vec3 n0=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n0=mat3(instanceMatrix)*n0;
#endif
vP=(modelMatrix*q).xyz;vNw=mat3(modelMatrix)*n0;}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler3D;
uniform sampler3D uV0,uVx,uVy,uVz,uVs;uniform mat4 uInv;uniform vec3 uMin,uDim,uVel,uAmbra,uCasa,uCielo;uniform vec4 uGuad,uSch;uniform vec2 uTaglio;uniform float uBuio,uT,uSala;uniform sampler2D uFilm;uniform vec3 uStrisce[12];
varying vec4 vMat;varying vec3 vP,vNw,vO;${t?"varying float vSt,vHo;":""}
${r_}
vec3 irr(vec3 c,vec3 X,vec3 Y,vec3 Z,vec3 n){vec3 l=sqrt(X*X+Y*Y+Z*Z)+1e-6,q=.5+.5*(X*n.x+Y*n.y+Z*n.z)/l,r=min(l/(c+1e-6),vec3(.98)),p=1.+2.*r,a=(1.-r)/(1.+r);return c*(a+(1.-a)*(p+1.)*pow(max(q,1e-4),p));}
vec3 luceVol(vec3 pl,vec3 nl,float ao){vec3 u=(pl+nl*.17-uMin)/uDim;vec4 c=texture(uV0,u),X=texture(uVx,u),Y=texture(uVy,u),Z=texture(uVz,u),S=texture(uVs,u);
 vec3 f=irr(c.rgb,X.rgb,Y.rgb,Z.rgb,nl)*uGuad.x,l=irr(c.aaa,X.aaa,Y.aaa,Z.aaa,nl)*uGuad.y,k=irr(S.www,S.xxx,S.yyy,S.zzz,nl)*uGuad.z;
 return (f*mix(vec3(1.12,.98,.8),vec3(1.),uSala)+l*uCasa*uSala+k*uCielo*uSala)*ao;}
`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 nW=normalize(vNw)*(gl_FrontFacing?1.:-1.),nL=normalize(mat3(uInv)*nW),pL=(uInv*vec4(vP,1.)).xyz;float aoP=vMat.w,rug=vMat.y,rilievo=0.,lucido=0.,px=length(fwidth(vP));
int kk=int(vMat.x+.5);vec2 g2=abs(nW.y)>.6?vP.xz:abs(nW.x)>.6?vP.zy:vP.xy;
if(kk==1){vec2 q=g2/vec2(1.8,.9);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=fract(q);float t=h21(id),v=fbm(vec2(g2.x*.7+t*30.,g2.y*7.+t*9.)),b=vn(vec2(g2.x*9.,g2.y*46.)+t*50.);vec2 e=min(f,1.-f)*vec2(1.8,.9);float j=mix(1.,smoothstep(.002,.005+px,min(e.x,e.y)),clamp(.012/(px+.001),.12,1.));
 diffuseColor.rgb*=(.93+.1*t)*(.78+.44*v)*mix(1.,.93+.1*b,smoothstep(.03,.0,px));diffuseColor.rgb*=mix(.62,1.,j);rug=.32+.22*v+.4*(1.-j);lucido=1.;}
else if(kk==2){float a=vP.y;vec2 q=abs(nW.y)>.6?vP.xz:vec2(vP.x+vP.z,a);float t=h21(vec2(floor(q.x*11.),3.)),v=fbm(vec2(q.x*34.+t*20.,q.y*1.3+t*7.));diffuseColor.rgb*=(.7+.35*t)*(.62+.75*v);rug=mix(.62,.42,v);}
else if(kk==3){float v=vn(vP.xz*vec2(130.,130.)+vP.y*90.),w=fbm(vP.xz*2.3);float d=smoothstep(.012,.002,px);diffuseColor.rgb*=(.8+.4*w)*mix(1.,.45+1.1*v,d);rug=1.;}
else if(kk==4){float w=vn(vO.xy*vec2(9.,13.)+vP.xz*3.),t=vn(vec2(vO.x*230.+vO.z*61.,vO.y*230.+vO.z*197.));diffuseColor.rgb=uVel*(.86+.28*w)*mix(1.,.8+.4*t,smoothstep(.006,.001,px));
 vec2 b=abs(vO.xy-vec2(0.,.72));float cuc=max(b.x-.235,b.y-.265);if(nL.z>.3&&vO.z>.25)aoP*=1.-.5*smoothstep(.006+px,.0,abs(cuc))*smoothstep(.02,.004,px);}
else if(kk==5){float w=fbm(vO.xy*vec2(7.,8.)+vP.xz*2.),t=vn((vO.xy+vO.zz)*vec2(120.,130.));diffuseColor.rgb=uVel*(.62+.62*w)*mix(1.,.9+.2*t,smoothstep(.006,.001,px));rug=.34+.25*w+.08*t;lucido=.8;}
else if(kk==6){vec2 q=g2/vec2(1.5,.75);q.x+=.5*mod(floor(q.y),2.);float t=h21(floor(q)),v=fbm(g2*1.4+t*13.),s=vn(g2*31.);vec2 f=fract(q),e=min(f,1.-f)*vec2(1.5,.75);float j=mix(1.,smoothstep(.002,.008+px,min(e.x,e.y)),clamp(.012/(px+.001),.18,1.));diffuseColor.rgb*=(.9+.14*t)*(.76+.46*v)*(.92+.16*s)*mix(.6,1.,j);rug=.85;}
else if(kk==7){float t=h21(floor(g2/vec2(1.1,2.8))),v=fbm(g2*5.);diffuseColor.rgb*=(.85+.2*t)*(.85+.3*v);vec2 f=fract(g2/vec2(1.1,2.8));diffuseColor.rgb*=mix(.4,1.,smoothstep(.0,.012+px,min(f.x,1.-f.x)*1.1));rug=.75;}
else if(kk==8){float v=fbm(g2*3.),t=vn(g2*vec2(38.,31.));diffuseColor.rgb*=(.5+.8*v)*(.6+.8*t);rug=1.;}
else if(kk==9){float t=vn(vP.xz*160.+vP.y*vec2(210.,170.)),w=fbm(vec2(pL.z,pL.y)*1.7);diffuseColor.rgb*=(.8+.35*w)*mix(1.,.7+.6*t,smoothstep(.01,.002,px));rug=.95;}
else if(kk==10){vec2 q=pL.xz/vec2(1.2,.6),f=fract(q);vec2 e=min(f,1.-f)*vec2(1.2,.6);diffuseColor.rgb*=(.8+.3*h21(floor(q)))*mix(.35,1.,smoothstep(.0,.01+px,min(e.x,e.y)));rug=.95;}
else if(kk==11){float a=(vP.x+vP.z)*7.;float f=fract(a);diffuseColor.rgb*=mix(.75,mix(.5,1.,smoothstep(0.,.25,min(f,1.-f))),smoothstep(.1,.02,px))*(.8+.4*fbm(g2*1.5));rug=.7;}
${t?"if(kk==4||kk==5){float oc=smoothstep(.5,1.,vSt)*(1.-smoothstep(1.,1.5,vSt)),cf=smoothstep(1.5,2.,vSt);float gr=dot(diffuseColor.rgb,vec3(.3,.5,.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.021,.021)+gr*.12,oc);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.42,.09),cf);}":""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rug,.05,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMat.z;").replace("#include <lights_fragment_begin>",ne.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=uGuad.w;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 vW=normalize(cameraPosition-vP),alb=diffuseColor.rgb;float nv=clamp(dot(nW,vW),0.,1.);vec3 Eg=luceVol(pL,nL,aoP);
reflectedLight.indirectDiffuse+=Eg*alb*(1.-vMat.z*.6);
if(kk==4||kk==9){float sh=pow(1.-nv,3.);reflectedLight.indirectDiffuse+=Eg*(alb*1.6+.012)*sh;}
if(vMat.z>.1)reflectedLight.indirectSpecular+=luceVol(pL,normalize(mat3(uInv)*reflect(-vW,nW)),aoP)*alb*1.8;
if(uSala>.5){ // schermo riflesso da pelle, metalli e legni
 vec3 r=normalize(mat3(uInv)*reflect(-vW,nW));float sd=uSch.x;if(r.z<-.02&&(lucido>.1||vMat.z>.1||rug<.6)){float t=(sd-pL.z)/r.z;vec2 h=pL.xy+r.xy*t,uv=vec2(h.x/uSch.y+.5,(h.y-uSch.w)/uSch.z);float bl=.04+rug*.35;vec2 a=smoothstep(vec2(-bl),vec2(bl),uv)*smoothstep(vec2(1.+bl),vec2(1.-bl),uv);uv=clamp(uv,0.,1.);uv.y=uTaglio.x+uv.y*uTaglio.y;float F=mix(.04+.7*pow(1.-nv,5.),.8,vMat.z);
  reflectedLight.indirectSpecular+=textureLod(uFilm,uv,4.+rug*5.).rgb*a.x*a.y*F*uGuad.x*(1.-rug*.6)*aoP;}
 if(abs(nL.y)<.8&&pL.y>.0-9.)for(int i=0;i<12;i++){vec3 q=uStrisce[i];float dl=abs(pL.z-q.y),lt=step(0.,pL.x*q.x)*smoothstep(abs(q.x)-.6,abs(q.x)-.3,abs(pL.x));reflectedLight.indirectDiffuse+=alb*uAmbra*lt*smoothstep(q.z-.5,q.z+.4,pL.y)*(exp(-dl*5.5)*1.5+exp(-dl*1.5)*.2)*1.5;}
}else{float F=pow(1.-nv,5.)*lucido;reflectedLight.indirectSpecular+=vec3(1.,.86,.68)*F*.35*aoP;}
${t?"if(vHo>.0){totalEmissiveRadiance+=vHo*vec3(1.,.62,.2)*(.1+1.3*pow(1.-nv,2.))+vHo*alb*.8;}if(vSt>1.5&&(kk==4||kk==5))totalEmissiveRadiance+=vec3(.34,.17,.03)*(vSt-1.);":""}`).replace("#include <opaque_fragment>",`if(uSala<.5)outgoingLight=mix(outgoingLight,vec3(.62,.4,.25),smoothstep(44.,74.,length(vP.xz)));outgoingLight*=uBuio;
#include <opaque_fragment>`)},n}var Xi=class{constructor(){this.p=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a=0,o=0,l=1){let c=this.p.length/3;this.p.push(...t,...e,...n,...s),this.u.push(o,0,a,l,0,a,l,1,a,o,1,a);for(let u=0;u<4;u++)this.c.push(...r);this.i.push(c,c+1,c+2,c,c+2,c+3)}fine(t,e){let n=new Ce;n.setAttribute("position",new ue(this.p,3)),n.setAttribute("aU",new ue(this.u,3)),n.setAttribute("color",new ue(this.c,3)),n.setIndex(this.i);let s=new Ke({transparent:!0,depthWrite:!1,blending:wi,side:Fe,uniforms:{uBuio:t,uK:e},vertexShader:"attribute vec3 aU,color;varying vec3 vU,vC;void main(){vU=aU;vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vU,vC;uniform float uBuio,uK;void main(){float a;if(vU.z<.5){float e=min(vU.x,1.-vU.x);a=pow(1.-vU.y,2.6)*smoothstep(0.,.08,e);}else if(vU.z<1.5){float r=length(vU.xy-.5)*2.;a=pow(max(1.-r,0.),2.4);}else{float r=abs(vU.y-.5)*2.;a=pow(1.-r,3.)*smoothstep(0.,.1,min(vU.x,1.-vU.x));}gl_FragColor=vec4(vC*a*uBuio*uK,1.);
#include <colorspace_fragment>
}`}),r=new xe(n,s);return r.renderOrder=5,r}};var re=5.45,a_=[1.25,.62,.2],o_=[1.3,.82,.42];function Oo(i,{w:t,h:e,fg:n="#fff",bg:s=null,corpo:r=.7,peso:a=700,px:o=128,fam:l='"Sofia Sans Extra Condensed"',spazio:c=0}){let u=document.createElement("canvas");u.height=o,u.width=Math.round(o*t/e);let f=u.getContext("2d");s&&(f.fillStyle=s,f.fillRect(0,0,u.width,u.height)),f.fillStyle=n,f.font=`${a} ${o*r}px ${l}, "Arial Narrow", sans-serif`,f.textAlign="center",f.textBaseline="middle",c&&(f.letterSpacing=c+"px"),f.fillText(i,u.width/2,u.height*.53);let d=new Qs(u);return d.colorSpace=He,d.anisotropy=8,new xe(new Ln(t,e),new Mn({map:d,transparent:!s,toneMapped:!1}))}function Zh(i,t,e,n){let s=new yn;s.position.set(...i.origine),s.rotation.y=i.yaw,s.updateMatrixWorld(!0);let r=Fo(t,s.matrixWorld.clone().invert()),a=i.W/2,o=i.D,l=i.schermo,c={value:1};r.uSala.value=1,r.uFilm.value=e.tex,r.uSch.value.set(l.d+l.bow*.4,l.w,l.h,l.y);{let P=r.uVel.value.set(i.velluto),y=(P.r+P.g+P.b)/3;P.lerp(new jt(y,y,y),i.vip?.1:.16).multiplyScalar(i.id===2?2.6:i.vip?.95:1.25)}let u=Math.min(16/9/(l.w/l.h),1);r.uTaglio.value.set((1-u)*(1-e.fuoco),u);let f=Yc(i);f.strisce.slice(0,12).forEach((P,y)=>r.uStrisce.value[y].set(P.lato*a,P.d,P.y0));let d=ws(r),p=new ln,x=new ln,S=new Xi,g=new ln,_=new Xi,T={col:"#0b0a0a",r:.95},F={col:"#353130",k:Se.pannello,r:.8},R={col:"#47433f",k:Se.moquette,r:1},C={col:"#5f4636",k:Se.noce,r:.5},w={col:"#2c1c14",k:Se.noce,r:.6},h={col:"#2e3338",k:Se.pannello,r:.85},v={col:"#b98a4a",r:.32,met:.9},E={col:i.pannello,k:i.vip?Se.noce:Se.tessuto,r:.9},b=P=>({lin:P}),A=i.dc===void 0?1:26,N=Array.from({length:A+1},(P,y)=>-a+2*a*y/A);for(let P=0;P<i.file;P++){let y=i.fondo+P*i.rise;for(let m=0;m<A;m++){let D=N[m],B=N[m+1],H=P?pi(i,P,D):0,rt=P?pi(i,P,B):0,K=P<i.file-1?pi(i,P+1,D):o,X=P<i.file-1?pi(i,P+1,B):o;p.quad([D,y,K],[B,y,X],[B,y,rt],[D,y,H],R),P&&p.quad([B,y-i.rise,rt],[D,y-i.rise,H],[D,y,H],[B,y,rt],R)}}for(let P of f.passi)for(let[y,m]of[[0,0],[-i.rise/2,.36]]){let D=i.dc===void 0?1:5;for(let B=0;B<D;B++){let H=P.lato*(P.s0+(P.s1-P.s0)*B/D),rt=P.lato*(P.s0+(P.s1-P.s0)*(B+1)/D),[K,X]=H<rt?[H,rt]:[rt,H],$=P.y+y,at=lt=>pi(i,P.k,lt)-m,mt=(P.lato<0?D-1-B:B)/D,L=mt+1/D,Z=$-i.rise/2;m&&(p.quad([K,$,at(K)+m],[X,$,at(X)+m],[X,$,at(X)],[K,$,at(K)],R),p.quad([X,Z,at(X)],[K,Z,at(K)],[K,$,at(K)],[X,$,at(X)],R)),x.quad([K,$+.003,at(K)+.035],[X,$+.003,at(X)+.035],[X,$+.003,at(X)],[K,$+.003,at(K)],b([.8,.42,.15])),x.quad([X,$-.02,at(X)-.004],[K,$-.02,at(K)-.004],[K,$+.003,at(K)-.004],[X,$+.003,at(X)-.004],b(a_)),S.quad([K,Z+.008,at(K)-.01],[X,Z+.008,at(X)-.01],[X,Z+.008,at(X)-.42],[K,Z+.008,at(K)-.42],[.17,.085,.03],0,mt,L),S.quad([K,$-.02,at(K)-.008],[X,$-.02,at(X)-.008],[X,Z,at(X)-.008],[K,Z,at(K)-.008],[.2,.1,.035],0,mt,L)}}for(let P of[-1,1]){let y=P*a,m=K=>P*(a-K),D=(K,X,$,at,mt,L,Z=0)=>P<0?p.quad([m(Z),at,X],[m(Z),$,K],[m(Z),mt,K],[m(Z),mt,X],L):p.quad([m(Z),$,K],[m(Z),at,X],[m(Z),mt,X],[m(Z),mt,K],L),B=K=>Pr(i,K),H=[0,3.5,...Lr(i,P).map(K=>K.b),o],rt=[{a:0,b:3.5,tipo:"scuro",f:1},...Lr(i,P),{a:o-.9,b:o,tipo:"scuro",f:1}];for(let K=0;K<H.length-1;K++){let X=H[K],$=H[K+1],at=B(X),mt=B($);((Z,lt,dt,xt)=>P<0?p.quad(Z,lt,dt,xt,F):p.quad(lt,Z,xt,dt,F))([m(.1),i.fondo,$],[m(.1),i.fondo,X],[m(.1),at,X],[m(.1),mt,$]),p.barra([m(.08),at+.02,X],[m(.08),mt+.02,$],.16,.045,C),X>=3.4&&(p.barra([m(.2),at-.32,X],[m(.2),mt-.32,$],.04,.035,{col:"#1a1817",r:.35,met:.7}),((lt,dt,xt,yt)=>S.quad(lt,dt,xt,yt,[.075,.043,.019]))([m(.105),at-.34,X],[m(.105),mt-.34,$],[m(.105),mt-.7,$],[m(.105),at-.7,X]))}rt.forEach((K,X)=>{let $=K.tipo==="doghe"?w:K.tipo==="colore"?E:F;if(D(K.a,K.b,B(K.a),B(K.b),re,$,K.tipo==="colore"?.05:0),K.tipo==="colore"&&D(K.a,K.a+.02,B(K.a),B(K.a),re,T,.051),K.tipo==="doghe")for(let at=K.a+.05;at<K.b-.03;at+=.088){let mt=B(at)+.05,L=at,Z=at+.05,lt=.075,dt=m(lt);D(L,Z,mt,mt,re,C,lt),p.quad(...P<0?[[dt,mt,L],[y,mt,L],[y,re,L],[dt,re,L]]:[[y,mt,L],[dt,mt,L],[dt,re,L],[y,re,L]],C,[.8,.25,.25,.8].slice(0)),p.quad(...P<0?[[y,mt,Z],[dt,mt,Z],[dt,re,Z],[y,re,Z]]:[[dt,mt,Z],[y,mt,Z],[y,re,Z],[dt,re,Z]],C,[.25,.8,.8,.25])}(K.tipo==="scuro"&&!K.f||i.vip&&X%2===0&&!K.f)&&p.add(cn(.24,.42,.3,.02,{k:1,m:1}),Qt(m(.22),Math.min(B(K.b)+1.75,re-.55),(K.a+K.b)/2,0,0,P*.18),{col:"#121111",r:.7})})}for(let P of f.strisce){let y=P.lato*(a-.082),m=(D,B)=>P.lato<0?[[y,P.y0,B],[y,P.y0,D],[y,P.y1,D],[y,P.y1,B]]:[[y,P.y0,D],[y,P.y0,B],[y,P.y1,B],[y,P.y1,D]];x.quad(...m(P.d-.018,P.d+.018),b(o_))}for(let P of f.applique){let y=P.lato*(a-.06),m=P.d>o-.5,D=m?.24:.05;p.add(new We(.1,m?.56:.16,.1),Qt(P.lato*(a-.06),P.y,P.d),v),x.box(y-P.lato*.055,y-P.lato*.07,P.y-D,P.y+D,P.d-.028,P.d+.028,b([1.7,1.05,.5]));let B=m?.85:.75,H=P.lato*(a-(m?.02:.07));S.quad([H,P.y-B*1.5,P.d-B],[H,P.y-B*1.5,P.d+B],[H,P.y+B*1.5,P.d+B],[H,P.y+B*1.5,P.d-B],[.62,.33,.12],1)}let I=(P,y,m,D,B=h,H=o)=>p.quad([y,m,H],[P,m,H],[P,D,H],[y,D,H],B),U=.82,V=2.2,j=[-a,i.porte[0]-U,i.porte[0]+U,i.porte[1]-U,i.porte[1]+U,a];I(j[0],j[1],0,re),I(j[2],j[3],0,re),I(j[4],j[5],0,re);let O=[];for(let P of i.porte){I(P-U,P+U,V,re),p.quad([P-U,V,o],[P+U,V,o],[P+U,V,o+.4],[P-U,V,o+.4].slice(),T),p.quad([P-U,0,o+.4],[P-U,0,o],[P-U,re,o],[P-U,re,o+.4],T),p.quad([P+U,0,o],[P+U,0,o+.4],[P+U,re,o+.4],[P+U,re,o],T);for(let[B,H,rt,K]of[[P-U-.07,P-U-.03,0,V+.07],[P+U+.03,P+U+.07,0,V+.07],[P-U-.07,P+U+.07,V+.03,V+.07]])x.box(B,H,rt,K,o-.025,o-.005,b([1.25,.78,.38]),"xXyYz");let y=o-.006,m=[.3,.165,.065];S.quad([P-U-.05,0,y],[P-U-.05,V,y],[P-U-.6,V+.1,y],[P-U-.6,0,y],m),S.quad([P+U+.05,0,y],[P+U+.05,V,y],[P+U+.6,V+.1,y],[P+U+.6,0,y],m),S.quad([P-U-.05,V+.05,y],[P+U+.05,V+.05,y],[P+U+.1,V+.6,y],[P-U-.1,V+.6,y],m),S.quad([P-U,.006,o-.03],[P+U,.006,o-.03],[P+U,.006,o-.9],[P-U,.006,o-.9],[.16,.09,.035]);let D=Oo("USCITA",{w:.52,h:.2,fg:"#eafff0",bg:"#0e6b3a",corpo:.74});D.position.set(P,V+.36,o-.06),D.rotation.y=Math.PI,s.add(D),p.box(P-.28,P+.28,V+.24,V+.48,o-.055,o,T);for(let B of[-1,1]){let H=new ln;H.add(cn(U-.01,V-.02,.055,.012,{k:1,m:1}),Qt(-B*U/2,V/2,0),{col:"#35322f",r:.45,met:.15}),H.box(-B*(U-.1),-B*.12,1,1.05,-.085,-.03,{col:"#8d8780",r:.3,met:.9}),H.box(-B*(U-.16),-B*(U-.3),1.3,1.85,-.031,-.028,{col:"#0a0c0e",r:.12},"z");let rt=new xe(H.fine(),d);rt.position.set(P+B*U,0,o+.06),rt.userData.l=B,s.add(rt),O.push(rt)}}let J={y:3.85,w:i.id===1?1.1:.85};p.box(-J.w-.07,J.w+.07,J.y-.4,J.y+.4,o-.05,o,{col:"#15171a",r:.5}),x.quad([J.w,J.y-.33,o-.055],[-J.w,J.y-.33,o-.055],[-J.w,J.y+.33,o-.055],[J.w,J.y+.33,o-.055],b([.05,.075,.095])),p.box(-.02,.02,J.y-.33,J.y+.33,o-.07,o-.05,T);for(let[P,y,m]of[[-.75,-.3,.05],[-.7,-.4,-.18],[.3,.62,-.1]])x.box(P*J.w,y*J.w,J.y+m,J.y+m+.1,o-.06,o-.058,b([.12,.2,.25]),"z");for(let P of[-.52,.52])p.add(cn(.3,.36,.24,.02,{k:1,m:1}),Qt(P*a,3.75,o-.14,.1),{col:"#121314",r:.7});let et=Math.round(i.W*14);for(let P=0;P<et;P++){let y=B=>[-a+2*a*B/et,.1+.055*Math.sin(B*1.45)],m=y(P),D=y(P+1);p.quad([m[0],i.fondo,m[1]],[D[0],i.fondo,D[1]],[D[0],re,D[1]],[m[0],re,m[1]],{col:"#292523",k:Se.tessuto,r:1})}let ot=l.w/2,St=l.bow?48:1,gt=P=>Ds(i,P),Dt=.16;if(((P,y)=>{for(let m=0;m<St;m++){let D=-ot-Dt+(l.w+2*Dt)*m/St,B=-ot-Dt+(l.w+2*Dt)*(m+1)/St;p.quad([D,P,gt(D)-.015],[B,P,gt(B)-.015],[B,y,gt(B)-.015],[D,y,gt(D)-.015],T),p.quad([D,y,gt(D)-.015],[B,y,gt(B)-.015],[B,y,gt(B)-.15],[D,y,gt(D)-.15],T)}})(l.y-Dt,l.y+l.h+Dt),i.palco){let P=i.fondo+.32,y=30,m=D=>{let B=-6.8+13.6*D/y;return[B,3.05-.9*(B/6.8)**2]};for(let D=0;D<y;D++){let B=m(D),H=m(D+1);p.quad([B[0],P,B[1]],[H[0],P,H[1]],[H[0],P,.2],[B[0],P,.2],{col:"#191716",r:.38}),p.quad([B[0],i.fondo,B[1]],[H[0],i.fondo,H[1]],[H[0],P,H[1]],[B[0],P,B[1]],T),x.quad([B[0],P-.03,B[1]+.004],[H[0],P-.03,H[1]+.004],[H[0],P-.015,H[1]+.004],[B[0],P-.015,B[1]+.004],b([.5,.26,.09]))}}{let P=a-.11,y=i.fondo;p.quad([P,y,2.25],[P,y,3.2],[P,y+2.05,3.2],[P,y+2.05,2.25],{col:"#171514",r:.4}),p.box(P-.06,P-.01,y+1,y+1.04,2.4,3.05,{col:"#8d8780",r:.3,met:.9});let m=Oo("HALL "+i.id,{w:.62,h:.22,fg:"#ffd9a0",bg:"#120d09",corpo:.72});m.position.set(a-.55,y+2.35,2.72),m.rotation.y=0,p.box(a-.89,a-.21,y+2.22,y+2.48,2.66,2.71,T),s.add(m)}p.quad([-a,re,0],[a,re,0],[a,re,o],[-a,re,o],{col:"#262321",k:Se.soffitto,r:.95});for(let P of[-.27,.27])for(let y=0;y<3;y++){let m=[P*i.W,re-.012,o*(.42+y*.23)],D=.055;g.add(new Sn(D,20),Qt(m[0],m[1],m[2],Math.PI/2),b([.95,.7,.46])),_.quad([m[0]-.5,m[1]-.002,m[2]-.5],[m[0]+.5,m[1]-.002,m[2]-.5],[m[0]+.5,m[1]-.002,m[2]+.5],[m[0]-.5,m[1]-.002,m[2]+.5],[.05,.035,.02],1)}if(i.vip)for(let P of[-1,1]){let y=P*a,m=P*(a-1.5),D=P*(a-1.9),B=(rt,K,X,$,at)=>P<0?p.quad(rt,K,X,$,at):p.quad(K,rt,$,X,at),H={col:"#4a4038",r:.9};B([y,re-.5,0],[m,re-.5,0],[m,re-.5,o],[y,re-.5,o],H),B([m,re-.5,0],[D,re,0],[D,re,o],[m,re-.5,o],H);for(let[rt,K]of[[re-.49,.03]]){let X=P*(a-1.5),$=P*(a-1.5-K);g.quad(...P<0?[[X,rt,0],[$,rt+.012,0],[$,rt+.012,o],[X,rt,o]]:[[$,rt+.012,0],[X,rt,0],[X,rt,o],[$,rt+.012,o]],b([1.1,.85,.6]))}_.quad([m,re-.47,0],[m,re-.47,o],[P*(a-2.6),re-.02,o],[P*(a-2.6),re-.02,0],[.3,.2,.11])}for(let P of qc(i)){let y=Qt(P.s,P.y,P.d,0,P.yaw),m=(H,rt,K)=>y.clone().multiply(Qt(H,rt,K)),D=(H,rt,K)=>new W(H,rt,K).applyMatrix4(y).toArray();p.add(cn(.4,.54,.62,.02),m(0,.31,0),C),p.add(new We(.43,.022,.66),m(0,.59,0),v),p.add(new We(.405,.012,.635),m(0,.6,0),{col:"#5b3a27",k:Se.noce,r:.35}),p.add(new We(.41,.02,.63),m(0,.06,0),v);for(let H of[-.2])p.add(new zi(.047,.008,6,22),m(0,.608,H).multiply(Qt(0,0,0,Math.PI/2)),v),p.add(new Sn(.044,18),m(0,.609,H).multiply(Qt(0,0,0,-Math.PI/2)),{col:"#050404",r:.5});p.add(new ke(.05,.058,.025,20),m(0,.62,.1),v),p.add(new ke(.013,.02,.17,12),m(0,.71,.1),v),x.add(new ke(.05,.092,.15,22,1,!0),m(0,.86,.1),{lin:[1.3,.9,.56]}),x.add(new Sn(.05,18),m(0,.934,.1).multiply(Qt(0,0,0,-Math.PI/2)),{lin:[1.6,1.3,.95]});let B=.42;S.quad(D(-B,.612,.1-B),D(B,.612,.1-B),D(B,.612,.1+B),D(-B,.612,.1+B),[.26,.15,.065],1),S.quad(D(-B,.84-B,.12),D(B,.84-B,.12),D(B,.84+B,.12),D(-B,.84+B,.12),[.16,.09,.035],1)}let vt=new xe(p.fine(),d);vt.receiveShadow=!0,s.add(vt);let At=new Mn({vertexColors:!0,toneMapped:!1,side:Fe}),Ht=new xe(x.fine(),At);s.add(Ht);let Mt=S.fine(r.uBuio,c),Vt=new yn;Vt.add(new xe(g.fine(),At),_.fine(r.uBuio,c)),Vt.visible=!1,s.add(Mt,Vt);let Y=ws(r,{seat:!0}),st=new Bi(new Float32Array(n.length),1),wt=[],Lt=new rn;st.setUsage(Kl);for(let P of[!1,!0]){let y=Yh(i,P);y.setAttribute("aStato",st);let m=new Mi(y,Y,n.length);n.forEach((H,rt)=>{Lt.position.set(H.s,H.y,H.d),Lt.rotation.set(0,H.yaw,0),Lt.updateMatrix(),m.setMatrixAt(rt,Lt.matrix)});let D=Xc(i),B=new Mi($h(i,P),d,D.length);D.forEach((H,rt)=>{Lt.position.set(H.s,H.y,H.d),Lt.rotation.set(0,H.yaw,0),Lt.updateMatrix(),B.setMatrixAt(rt,Lt.matrix)});for(let H of[m,B])H.receiveShadow=!0,H.frustumCulled=!1,s.add(H);wt.push([m,B])}let It={uFilm:r.uFilm,uTaglio:r.uTaglio,uT:Ts.uT,uBuio:r.uBuio,uLuce:{value:1},uZ:{value:1}},Nt=new Ln(l.w,l.h,48,1),G=Nt.attributes.position;for(let P=0;P<G.count;P++)G.setXYZ(P,G.getX(P),G.getY(P)+l.y+l.h/2,gt(G.getX(P)));let ht=new xe(Nt,new Ke({uniforms:It,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D uFilm;uniform vec2 uTaglio;uniform float uT,uBuio,uLuce;
void main(){vec2 c=vU-.5;float z=1.035+.022*sin(uT*.11);vec2 u=.5+c/z+vec2(.008*sin(uT*.083),.008*cos(uT*.067));u.y=uTaglio.x+u.y*uTaglio.y;vec3 k=texture2D(uFilm,u).rgb;vec2 q=abs(c)*2.;float v=1.-.16*dot(c,c)*4.;v*=smoothstep(1.,.992,q.x)*smoothstep(1.,.985,q.y);float f=1.+.012*sin(uT*37.)*sin(uT*13.3)+.012*sin(uT*2.1);gl_FragColor=vec4(k*v*f*uLuce*uBuio,1.);
#include <colorspace_fragment>
}`}));s.add(ht);let ct=new W(.12,J.y,o-.12),bt=[],ut=[],pt=[],zt=(P,y,m)=>{let D=bt.length/3,B=10;for(let H=0;H<=B;H++){let rt=H/B;for(let[K,X]of[[P,0],[y,1]])bt.push(ct.x+(K[0]-ct.x)*rt,ct.y+(K[1]-ct.y)*rt,ct.z+(K[2]-ct.z)*rt),ut.push(K[0]/l.w+.5,(K[1]-l.y)/l.h,rt,m);H<B&&pt.push(D+H*2,D+H*2+1,D+H*2+3,D+H*2,D+H*2+3,D+H*2+2)}};for(let P=0;P<=12;P++){let y=(-.5+P/12)*l.w*.98;zt([y,l.y+.05,gt(y)],[y,l.y+l.h-.05,gt(y)],P)}for(let P=0;P<=8;P++){let y=l.y+l.h*P/8,m=ot*.98;zt([-m,y,gt(m)],[m,y,gt(m)],20+P)}let Xt=new Ce;Xt.setAttribute("position",new ue(bt,3)),Xt.setAttribute("aF",new ue(ut,4)),Xt.setIndex(pt);let z={value:0},pe=new xe(Xt,new Ke({transparent:!0,depthWrite:!1,blending:wi,side:Fe,uniforms:{...It,uF:z},vertexShader:"attribute vec4 aF;varying vec4 vF;varying vec3 vP;void main(){vF=aF;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec4 vF;varying vec3 vP;uniform sampler2D uFilm;uniform vec2 uTaglio;uniform float uT,uF;float h(float n){return fract(sin(n*91.7)*437.5);}
void main(){vec3 k=textureLod(uFilm,vec2(vF.x,uTaglio.x+vF.y*uTaglio.y),6.).rgb;float t=vF.z,a=.05/(t*t*20.+.75)*smoothstep(1.,.35,t)*smoothstep(0.,.05,t);a*=.6+.5*h(vF.w)+.2*sin(uT*(.6+h(vF.w+3.))+vF.w);float p=sin(vP.x*3.1+uT*.2)*sin(vP.y*4.3-uT*.13)*sin(vP.z*2.7+uT*.17);a*=1.+.35*p;gl_FragColor=vec4((k*.7+vec3(.2,.18,.15)*dot(k,vec3(.4))+.03)*a*uF,1.);
#include <colorspace_fragment>
}`}));pe.renderOrder=6,pe.frustumCulled=!1,s.add(pe);let te=new xe(new Ln(6.4,4.6),new Ke({transparent:!0,depthWrite:!1,depthTest:!1,blending:wi,uniforms:{uT:Ts.uT,uF:z},vertexShader:"varying vec2 vU;void main(){vU=(uv-.5)*vec2(6.4,4.6);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform float uT,uF;float h(float n){return fract(sin(n*127.1)*43758.5);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float r=length(vU),a=atan(vU.x,-vU.y);float w=n1(a*9.+uT*.05)*n1(a*23.-uT*.07+9.)*1.6+.12;float e=smoothstep(1.,.2,length(vU/vec2(3.2,2.3)));float k=w*.16/(r+.12)*e+.05/(r*r*9.+.012);gl_FragColor=vec4(vec3(1.,.86,.66)*k*uF,1.);
#include <colorspace_fragment>
}`}));te.position.set(ct.x,ct.y,o-.14),te.rotation.y=Math.PI,te.renderOrder=7,s.add(te);let de=s.matrixWorld.clone().invert(),_t=new W,ge=new W,Gt={h:i,g:s,amb:r,posti:n,stato:st,schermo:ht,uS:It,uSeat:Y.userData.u,centro:new W(...fi(i,0,0,i.D/2)),dettaglio(P){wt[0].forEach(y=>y.visible=!P),wt[1].forEach(y=>y.visible=P)},buio(P){r.uBuio.value=P,At.color.setScalar(P)},aloni(P){c.value=P},fascio(P){z.value=P,pe.visible=te.visible=P>.001},porteAperte(P){Vt.visible=P<.25;for(let y of O)y.rotation.y=-y.userData.l*P*1.75},colpita(P){_t.copy(P.origin).applyMatrix4(de),ge.copy(P.direction).transformDirection(de);let y=1e9,m=-1;for(let D of n){let B=Math.cos(D.yaw),H=Math.sin(D.yaw),rt=_t.x-D.s,K=_t.z-D.d,X=[rt*B-K*H,_t.y-D.y,rt*H+K*B],$=[ge.x*B-ge.z*H,ge.y,ge.x*H+ge.z*B],at=[-i.passo/2,0,-.36],mt=[i.passo/2,1.05,.46],L=0,Z=y;for(let lt=0;lt<3;lt++){let dt=1/($[lt]||1e-9),xt=(at[lt]-X[lt])*dt,yt=(mt[lt]-X[lt])*dt;xt>yt&&([xt,yt]=[yt,xt]),L=Math.max(L,xt),Z=Math.min(Z,yt)}L<Z&&(y=L,m=D.i)}return m}};return Gt.dettaglio(!1),Gt.fascio(0),Gt.porteAperte(1),Gt}var Pe=5.45,gc=7,we=()=>(gc=gc*16807%2147483647,gc/2147483647);function Jh(i,t){let e=new ln,n=new W,s=new he,r=new Re,a=new Ce;a.setAttribute("position",new ue([0,0,-.5,.16,.02,0,0,0,.5,-.16,.02,0],3)),a.setAttribute("normal",new ue([0,1,0,0,1,0,0,1,0,0,1,0],3)),a.setIndex([0,3,2,0,2,1]);let o=Array.from({length:11},()=>(n.set(we()-.5,(we()-.4)*.8,we()-.5).normalize().multiplyScalar(i*(.35+.3*we())),[n.x,n.y,n.z,i*(.34+.22*we())])),l=["#6f7a45","#59683a","#849059","#475530","#76824d"].map(f=>({col:f,r:.8}));for(let f=0;f<t;f++){let d=o[f%o.length];n.set(we()*2-1,we()*2-1,we()*2-1).normalize();let p=d[3]*Math.cbrt(.25+.75*we()),x=d[0]+n.x*p,S=d[1]+n.y*p*.85,g=d[2]+n.z*p,_=Math.min(Math.hypot(x,S,g)/i,1),T=.13+.1*we();r.setFromEuler(new Ue((we()-.5)*1.6,we()*6.3,(we()-.5)*1.6)),s.compose(new W(x,2.35+S,g),r,new W(T*1.4,T,T)),n.set(x,S*1.2+.3,g).normalize();let F=e.nv;e.add(a,s,l[we()*5|0],()=>.25+.75*_**1.5);for(let R=F;R<e.nv;R++)e.n[R*3]=e.n[R*3]*.35+n.x*.65,e.n[R*3+1]=e.n[R*3+1]*.35+n.y*.65,e.n[R*3+2]=e.n[R*3+2]*.35+n.z*.65}let c={col:"#5a4c3e",r:.95},u=[0,.3,0];for(let f=0;f<4;f++){let d=[u[0]+(we()-.5)*.22,u[1]+.42,u[2]+(we()-.5)*.22];e.barra(u,d,.19-f*.025,.17-f*.02,c),u=d}for(let f=0;f<4;f++)e.barra(u,[u[0]+(we()-.5)*1.1,u[1]+.5,u[2]+(we()-.5)*1.1],.06,.06,c);return e.fine()}function Kh(i){let t=new yn,e=Fo(i,new he),n=ws(e),s=new ln,r=new ln,a=new ln,o=new Xi,l={col:"#1d1b1a",r:.9},c={col:"#d9c09a",k:Se.travertino,r:.4},u={col:"#65463a",k:Se.noce,r:.5},f={col:"#262322",r:.9},d={col:"#3a3837",k:Se.facciata,r:.8},p={col:"#1b1a1a",r:1},x={col:"#c08f4c",r:.3,met:.9},S={col:"#efe6d8",r:.28},g={col:"#d8cbb8",r:.9},_={col:"#100f0f",r:.8},T={col:"#2b2521",r:.4,met:.5},{xs:F,zs:R,t:C}=Zc(),w=Y=>Y==="foyer"?u:Y==="fuori"?d:Y==="vestibolo"||Y==="porta"?f:p,h=Y=>Y!==null&&Y!=="sala";for(let Y=-1;Y<R.length;Y++)for(let st=-1;st<F.length;st++){let wt=C(st,Y),Lt=F[st],It=F[st+1],Nt=R[Y],G=R[Y+1];if(wt===null?s.quad([Lt,Pe,G],[It,Pe,G],[It,Pe,Nt],[Lt,Pe,Nt],l):wt!=="sala"&&wt!=="fuori"&&r.quad([Lt,0,G],[It,0,G],[It,0,Nt],[Lt,0,Nt],wt==="foyer"?c:wt==="porta"?{col:"#1a1817",r:.9}:p),!h(wt))continue;let ht=w(wt);C(st+1,Y)===null&&s.quad([It,0,Nt],[It,0,G],[It,Pe,G],[It,Pe,Nt],ht),C(st-1,Y)===null&&s.quad([Lt,0,G],[Lt,0,Nt],[Lt,Pe,Nt],[Lt,Pe,G],ht),C(st,Y+1)===null&&s.quad([It,0,G],[Lt,0,G],[Lt,Pe,G],[It,Pe,G],ht),C(st,Y-1)===null&&s.quad([Lt,0,Nt],[It,0,Nt],[It,Pe,Nt],[Lt,Pe,Nt],ht)}for(let Y of $c){let[st,wt]=[Y.a,Y.b],Lt=wt[0]-st[0],It=wt[1]-st[1],Nt=Math.hypot(Lt,It),G=Qt((st[0]+wt[0])/2,Pe/2,(st[1]+wt[1])/2,0,-Math.atan2(It,Lt));s.add(new We(Nt,Pe,Y.sp),G,u),s.add(new We(Nt,.02,Y.sp),Qt((st[0]+wt[0])/2,Pe+.005,(st[1]+wt[1])/2,0,-Math.atan2(It,Lt)),l);let ht=Math.sign(st[0]);r.quad(...ht<0?[[st[0],.004,st[1]],[wt[0],.004,wt[1]],[wt[0],.004,-.6],[st[0],.004,-.62]]:[[wt[0],.004,wt[1]],[st[0],.004,st[1]],[st[0],.004,-.62],[wt[0],.004,-.6]],p)}for(let Y of[-1,1])for(let st=5.28;st<9.95;st+=.16)s.box(Y*8.5,Y*8.42,0,Pe,st,st+.09,u,Y<0?"XzZY":"xzZY");for(let Y=-5.9;Y<5.9;Y+=.16)Math.abs(Y+.045)>1.62&&s.box(Y,Y+.09,0,Pe,2.6,2.68,u,"ZxXY");for(let Y of[-1,1])s.box(Y*8.5,Y*8.4,0,.12,5.2,10,x),s.box(Y*1.6,Y*6,0,.12,2.6,2.7,x);for(let Y=0;Y<=12;Y++){let st=-7.5+1.25*Y;s.box(st-.05,st+.05,0,Pe,13.68,13.92,T)}for(let Y of[2.55,Pe-.08])s.box(-7.5,7.5,Y,Y+.1,13.72,13.88,T);s.box(-7.5,7.5,0,.05,13.7,13.9,x);let v=(Y,st,wt,Lt)=>{let It=Qt(Y,0,st,0,wt),Nt=(ct,bt,ut)=>new W(ct,bt,ut).applyMatrix4(It).toArray(),G=1.02;for(let[ct,bt,ut,pt]of[[-G,-G+.05,0,2.95],[G-.05,G,0,2.95],[-G,G,2.9,2.95]])a.quad(Nt(ct,ut,.1),Nt(bt,ut,.1),Nt(bt,pt,.1),Nt(ct,pt,.1),{lin:[1.4,.85,.4]});let ht=Oo("0"+Lt,{w:.9,h:.55,fg:"#ffe6bf",corpo:.95,peso:600});ht.position.set(...Nt(0,2.62,.1)),ht.rotation.y=wt,t.add(ht),o.quad(Nt(-G-.2,.012,.1),Nt(G+.2,.012,.1),Nt(G+.2,.012,1.3),Nt(-G-.2,.012,1.3),[.35,.2,.08])};v(0,2.62,0,1),v(-12.2,-2.08,0,2),v(12.2,-2.08,0,3),v(-10.58,3.2,Math.PI/2,4),v(10.58,3.2,-Math.PI/2,5);for(let Y of[-1,1])for(let st of[-1,1])s.add(cn(.98,2.6,.07,.015,{k:1,m:1}),Qt(Y*.98-Y*.1,1.3,1.05+(st>0,0)+.3,0,Y*1.15),{col:"#5a3a28",k:Se.noce,r:.4});for(let Y of[-1,1])s.box(Y*2.3,Y*4.1,.7,2.3,2.68,2.8,_),a.quad([Math.min(Y*2.4,Y*4),.8,2.81],[Math.max(Y*2.4,Y*4),.8,2.81],[Math.max(Y*2.4,Y*4),2.2,2.81],[Math.min(Y*2.4,Y*4),2.2,2.81],{lin:[1.1,.8,.5]}),o.quad([Math.min(Y*2.1,Y*4.3),.012,2.8],[Math.max(Y*2.1,Y*4.3),.012,2.8],[Math.max(Y*2.1,Y*4.3),.012,4],[Math.min(Y*2.1,Y*4.3),.012,4],[.4,.26,.12]);let E=-9.3,b=7.6;s.arco(E,b,3.35,4.05,-.5,.5,0,1.02,u,S,24),s.arco(E,b,4.05,4.09,-.5,.5,.14,.2,x,x,24),s.arco(E,b,4.05,4.09,-.5,.5,.72,.76,x,x,24),s.arco(E,b,2.75,3.35,-.44,.44,0,.74,u,{col:"#7a5138",k:Se.noce,r:.4},20);for(let Y of[-.3,0,.3])s.add(new We(.05,.36,.56),Qt(E+3.1*Math.cos(Y),.98,b+3.1*Math.sin(Y),0,-Y,.15),_);for(let Y of[-.15,.17])s.add(cn(.5,.1,.5,.045),Qt(E+2.35*Math.cos(Y),.55,b+2.35*Math.sin(Y),0,-Y),{col:"#8b6a4a",r:.7});s.box(-8.42,-8,0,2.4,6.1,9.1,u);for(let Y of[.9,1.4,1.9])a.box(-7.995,-7.99,Y,Y+.025,6.2,9,{lin:[1.3,.8,.36]},"X");let A=5.7,N=7.5;s.arco(A,N,1.75,2.4,Math.PI*.56,Math.PI*1.44,0,1.06,{col:"#cbb795",r:.5},S,44),s.arco(A,N,2.4,2.45,Math.PI*.56,Math.PI*1.44,.12,.2,x,x,44);for(let Y of[-1,1]){let st=N+Y*2.36,wt=N+Y*1.72;s.box(A-.45,7.5,0,1.06,Math.min(st,wt),Math.max(st,wt),{col:"#cbb795",r:.5},"xXzZ"),s.box(A-.45,7.5,1.055,1.062,Math.min(st,wt),Math.max(st,wt),S,"Y")}for(let Y=0;Y<9;Y++){let st=Math.PI*(.6+.8*Y/8),wt=A+2.95*Math.cos(st),Lt=N+2.95*Math.sin(st);s.add(new ke(.19,.17,.09,18),Qt(wt,.78,Lt),{col:"#7c4e2c",r:.5}),s.add(new ke(.022,.022,.74,8),Qt(wt,.37,Lt),x),s.add(new ke(.18,.2,.02,18),Qt(wt,.012,Lt),x)}s.box(8.42,7.95,0,2.6,5.7,9.3,u);for(let Y of[1.15,1.6,2.05]){a.box(7.945,7.94,Y-.03,Y-.01,5.8,9.2,{lin:[1.4,.85,.36]},"x");for(let st=5.9;st<9.15;st+=.13)we()>.12&&s.add(new ke(.018,.038,.3+.08*we(),7),Qt(7.86,Y+.16,st),{col:["#8a4a1c","#2f4a2a","#c7b27a","#5d1f1a","#d9d2c2"][we()*5|0],r:.15});s.box(7.95,7.76,Y-.01,Y,5.8,9.2,x)}for(let Y=0;Y<7;Y++){let st=Math.PI*(.62+.76*Y/6);s.add(new ke(.03,.025,.13,8),Qt(A+2.05*Math.cos(st),1.12,N+2.05*Math.sin(st)),{col:"#e8ddc8",r:.1})}let I=(Y,st,wt,Lt)=>{let It=Qt(Y,0,st,0,wt),Nt={col:Lt,r:.85};s.add(cn(.72,.22,.66,.08,{gonfio:{Y:.03}}),It.clone().multiply(Qt(0,.34,0)),Nt),s.add(cn(.8,.5,.18,.08),It.clone().multiply(Qt(0,.58,.32,.15)),Nt);for(let G of[-1,1])s.add(cn(.14,.3,.62,.06),It.clone().multiply(Qt(G*.38,.45,.02)),Nt)};for(let[Y,st]of[[-4.6,11.9],[3.9,11.9]])I(Y-.95,st,-Math.PI/2,"#7d5a3e"),I(Y+.95,st,Math.PI/2,"#5c5d48"),s.add(new ke(.36,.36,.04,28),Qt(Y,.42,st),x),s.add(new ke(.04,.12,.4,12),Qt(Y,.2,st),x),r.add(new Sn(1.75,40),Qt(Y,.006,st,-Math.PI/2),{col:"#8f7a60",k:Se.moquette,r:1});let U=Jh(.8,700),V={col:"#5a544c",r:.8};for(let[Y,st]of[[-7.9,13],[7.9,13],[-8,4.6],[8,4.6]])s.add(U,Qt(Y,-.75,st,0,Y,0,.85)),s.add(new ke(.34,.27,.55,24),Qt(Y,.28,st),V);let j={col:"#c9b699",k:Se.piazza,r:.85},O={col:"#8f8a82",k:Se.piazza,r:.9},J={col:"#6d7a3a",k:Se.prato,r:1},et=(Y,st,wt,Lt,It,Nt=-.004)=>r.quad([Y,Nt,Lt],[st,Nt,Lt],[st,Nt,wt],[Y,Nt,wt],It),ot=(Y,st,wt,Lt,It)=>{for(let Nt=Y;Nt<st;Nt+=14)for(let G=wt;G<Lt;G+=14)et(Nt,Math.min(Nt+14,st),G,Math.min(G+14,Lt),It)};ot(-30,30,14,70,j),et(-30,30,-20,-16,j),et(-30,-26,-16,14,j),et(26,30,-16,14,j),ot(-80,-30,-60,70,J),ot(30,80,-60,70,J),ot(-30,30,-60,-20,O);for(let Y of[-1,1])et(Y<0?-37:34,Y<0?-34:37,-60,70,O,.01),s.box(Y*30,Y*30.18,-.05,.09,-20,70,g),s.box(Y*33.85,Y*34,-.05,.07,-60,70,g);let St=Jh(1.5,1900),gt=[[-21,17.6],[-12.5,17.6],[12.5,17.6],[21,17.6],[-32,-10],[-31.9,1],[-32.1,9],[32,-8],[31.9,3],[32.1,11],[-22,27],[-9,28],[9,28],[22,27],[-32,20],[32,21],[-32,-21],[32,-20]],Dt=new Mi(St,ws(e,{lato:Fe}),gt.length);gt.forEach(([Y,st],wt)=>{let Lt=.92+.3*we();Dt.setMatrixAt(wt,Qt(Y,Math.abs(Y)>30?-.3:.1,st,0,we()*6.3,0,Lt)),Math.abs(Y)<30&&(s.arco(Y,st,.78,.92,0,Math.PI*2,0,.68,{col:"#8b8378",r:.85},{col:"#a59c8f",r:.85},32),r.add(new Sn(.8,28),Qt(Y,.6,st,-Math.PI/2),{col:"#3a2e22",r:1}))}),Dt.castShadow=Dt.receiveShadow=!0,Dt.frustumCulled=!1,t.add(Dt);for(let Y of[-16.8,16.8,0])s.add(cn(2.6,.1,.62,.03),Qt(Y,.44,18.2),{col:"#6b5442",k:Se.noce,r:.6}),s.box(Y-1,Y+1,0,.4,18,18.4,_);let it=new xe(s.fine(),n),vt=new xe(r.fine(),n);it.castShadow=it.receiveShadow=vt.receiveShadow=!0,t.add(it,vt);let At=new Mn({vertexColors:!0,toneMapped:!1,side:Fe}),Ht={value:1};t.add(new xe(a.fine(),At),o.fine(e.uBuio,Ht));let Mt=new xe(new Ln(15,Pe),new Mn({color:"#cfe0e6",transparent:!0,opacity:.07,side:Fe,depthWrite:!1}));Mt.position.set(0,Pe/2,13.8),t.add(Mt);let Vt=[];return t.traverse(Y=>{Y.isMesh&&Y.material.map&&Vt.push(Y.material)}),{g:t,amb:e,buio(Y){e.uBuio.value=Y,At.color.setScalar(Y),Mt.material.opacity=.07*Y;for(let st of Vt)st.color.setScalar(Y)}}}var Qh={1:[[.0015,.0044,.0071],[.0038,.012,.0174],[.052,.0777,.0769],[.213,.2475,.2119],[.6278,.6134,.4934],[.0369,.0782,.091],[.013,.0345,.0451],[.0121,.0386,.052],[.0039,.0142,.0206],[.0086,.0249,.0335],[.0253,.0448,.0491],[.1316,.1694,.149],[.3292,.3914,.344],[.1428,.2041,.1954],[.0651,.1093,.1109],[.0684,.105,.0967],[.0305,.0612,.0722],[.0307,.0679,.0799],[.0579,.0929,.0983],[.074,.1413,.1497],[.0863,.1571,.1656],[.1769,.2252,.2049],[.3183,.3327,.2747],[.4467,.3965,.2907],[.0292,.0502,.0571],[.059,.0928,.101],[.0535,.0748,.0766],[.0738,.1188,.1258],[.056,.0898,.093],[.0689,.0967,.0989],[.0829,.1081,.1065],[.1578,.1731,.1568]],2:[[.1604,.0998,.0512],[.3246,.2152,.1261],[.0751,.0624,.0451],[.0437,.0559,.0581],[.0531,.095,.111],[.0487,.123,.1538],[.0774,.1809,.2235],[.0045,.0191,.0263],[.2498,.1545,.0841],[.1064,.077,.0492],[.1171,.1126,.0953],[.0965,.1158,.1145],[.091,.1799,.2131],[.0937,.2232,.2718],[.0517,.1353,.172],[.0119,.036,.0476],[.1043,.0667,.0369],[.0473,.0281,.0143],[.0373,.0267,.0163],[.0498,.0581,.0549],[.0366,.0695,.08],[.042,.0948,.1161],[.04,.1048,.1297],[.0074,.0224,.0297],[.1091,.0601,.0256],[.0686,.0359,.0142],[.0469,.0254,.011],[.0314,.0252,.018],[.0258,.0361,.0372],[.0254,.0596,.071],[.0311,.0864,.1054],[.0026,.0097,.0124]],3:[[.6144,.4023,.2171],[.2166,.1475,.0907],[.6325,.4267,.2384],[.5408,.3711,.2181],[.6528,.5845,.4953],[.7476,.6328,.5044],[.8595,.6954,.5217],[.9501,.7744,.5589],[.5939,.3968,.2218],[.1847,.1283,.0815],[.4167,.2559,.1525],[.5516,.3649,.2058],[.3592,.2357,.1532],[.4506,.2862,.1722],[.5483,.3843,.2397],[.5429,.383,.2314],[.5047,.3289,.1767],[.1194,.074,.0448],[.2866,.1503,.0717],[.1917,.1123,.0554],[.1513,.0858,.0493],[.2856,.1815,.1108],[.1811,.1181,.0785],[.1579,.0953,.0601],[.1726,.1119,.055],[.0831,.0495,.0261],[.1579,.0776,.036],[.2445,.1399,.0704],[.1027,.0715,.0369],[.125,.0862,.0578],[.0666,.0529,.0435],[.1662,.1163,.0768]],4:[[.1486,.0987,.14],[.3054,.177,.2186],[.4021,.2132,.2317],[.2446,.1378,.172],[.1416,.112,.1532],[.2316,.1847,.2776],[.1258,.1224,.2129],[.058,.0713,.1347],[.3925,.1638,.104],[.5702,.2639,.1514],[.6989,.391,.1926],[.5463,.3282,.1677],[.0984,.0486,.0426],[.2523,.1419,.1309],[.2672,.1541,.1502],[.1749,.1167,.1286],[.0807,.0579,.0607],[.1095,.0755,.0733],[.1832,.1012,.0748],[.1104,.0591,.0388],[.0721,.048,.0466],[.1049,.0723,.0663],[.0701,.0513,.0543],[.0507,.0422,.0499],[.0381,.0237,.0234],[.0795,.0474,.0369],[.075,.0483,.0392],[.1133,.0592,.042],[.1026,.0625,.0426],[.086,.0537,.0392],[.0304,.0256,.0307],[.0264,.0223,.0264]],5:[[.4148,.3015,.2331],[.3396,.2541,.1883],[.3489,.2718,.2053],[.4028,.3132,.2432],[.4711,.4035,.3297],[.4416,.4379,.4322],[.4309,.3692,.3043],[.7714,.6053,.4253],[.5819,.4047,.3053],[.3105,.1996,.136],[.3693,.248,.1752],[.5118,.3491,.2385],[.4511,.3144,.2031],[.5872,.4344,.2843],[.3587,.2791,.2035],[.7771,.5824,.3323],[.4563,.3275,.2505],[.1764,.0944,.0516],[.2621,.1231,.0533],[.4758,.2764,.1267],[.2148,.1192,.0704],[.4634,.3024,.1942],[.5119,.3535,.2432],[.689,.4981,.3435],[.4031,.3014,.2621],[.1734,.121,.0965],[.1388,.0637,.0298],[.2172,.091,.0366],[.1258,.0531,.0206],[.3537,.2272,.1498],[.6413,.4267,.2914],[.687,.4492,.2841]]};var un=(...i)=>new W(...i),qi=(i,t,e)=>Math.min(Math.max(i,t),e),Bo=(i,t,e)=>i+(t-i)*e,_c=matchMedia("(prefers-reduced-motion: reduce)"),xc=()=>new Promise(i=>{let t=!1,e=()=>{t||(t=!0,i())};requestAnimationFrame(()=>setTimeout(e)),setTimeout(e,60)}),jh=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>e(new Error("File mancante: "+i)),document.head.append(n)}),oi={pianta:{f:6,l:7,c:4.5,s:.85,altre:1,edif:1,attiva:1,mappa:1,porte:1,fascio:0,aloni:1,esp:1},sala:{f:7,l:7.5,c:2.4,s:0,altre:.13,edif:.2,attiva:1,mappa:1,porte:1,fascio:0,aloni:1,esp:1},pov:{f:14,l:26,c:0,s:0,altre:0,edif:0,attiva:1,mappa:0,porte:0,fascio:1,aloni:1,esp:1}};function td(i,t){let e=new Co({canvas:i,antialias:!0,powerPreference:"high-performance"});e.toneMapping=lr,e.shadowMap.enabled=!0,e.shadowMap.type=ki,e.shadowMap.autoUpdate=!1,e.setClearColor(328708),e.debug.checkShaderErrors=location.search.includes("debug");let n=new Xs,s=new nn(35,1,.05,260),r=new rr("#ffbf82",5.2);r.position.copy(un(...Gc).normalize().multiplyScalar(70)).add(un(0,0,4)),r.target.position.set(0,0,4),r.castShadow=!0,r.shadow.mapSize.set(4096,4096),Object.assign(r.shadow.camera,{left:-42,right:42,top:30,bottom:-30,near:5,far:150}),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,r.shadow.radius=1.6,n.add(r,r.target);let a=1,o=1,l=1,c,u,f=!1,d=null,p="esterno",x=null,S={...oi.pianta},g=!1,_=0,T=0,F=0,R=new jt,C={},w={},h={p:un(2.4,1.7,13),q:new Re,fov:52,ox:0,oy:0},v={y:0,x:0,vy:0,vx:0,fov:60,meta:null},E={x:0,y:0,sx:0,sy:0};for(let G of en)w[G.id]=Wc(G);async function b(){await jh("assets-inline.js"),await Promise.all([0,1,2,3,4,5].map(pt=>jh(`dati-luce/${pt}.js`)));try{await Promise.all([document.fonts.load('700 40px "Sofia Sans Extra Condensed"'),document.fonts.load('600 40px "Sofia Sans Extra Condensed"')])}catch{}let G={};await Promise.all(Li.map(async pt=>{let zt=new Image;zt.src=window.__CINEMA_ASSETS[pt.img],await zt.decode();let Xt=new Ge(zt);Xt.colorSpace=He,Xt.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),Xt.generateMipmaps=!0,Xt.minFilter=ri,Xt.needsUpdate=!0,G[pt.sala]=Xt})),c=Kh(window.__CINEMA_LUCE[0]),n.add(c.g),await xc();for(let pt of en){C[pt.id]=Zh(pt,window.__CINEMA_LUCE[pt.id],{tex:G[pt.id],fuoco:Li.find(zt=>zt.sala===pt.id).fuoco},w[pt.id]),C[pt.id].acceso=0;{let zt=Qh[pt.id].reduce((Xt,z)=>Xt+(z[0]+z[1]+z[2])/96,0);C[pt.id].adatta=(.16/zt)**.75}n.add(C[pt.id].g),await xc()}delete window.__CINEMA_LUCE,delete window.__CINEMA_ASSETS;let ht=new Ce,ct=[],bt=[],ut=(pt,zt,Xt,z)=>{let pe=ct.length/3;for(let[te,de]of[[pt,z],[zt,z],[zt,Xt],[pt,Xt]])ct.push(te,0,de);bt.push(pe,pe+1,pe+2,pe,pe+2,pe+3)};ut(-.5,.5,-.5,-.485),ut(-.5,.5,.485,.5),ut(-.5,-.488,-.485,.485),ut(.488,.5,-.485,.485),ht.setAttribute("position",new ue(ct,3)),ht.setIndex(bt),u=new xe(ht,new Mn({color:"#ffb54d",transparent:!0,toneMapped:!1})),u.position.y=5.45+.03,u.visible=!1,n.add(u),A(),gt(oi.pianta),s.position.set(0,60,0),s.quaternion.setFromEuler(new Ue(-Math.PI/2,0,0)),s.updateMatrixWorld();for(let pt of Object.values(C))pt.dettaglio(!0),pt.fascio(1);e.compileAsync&&await e.compileAsync(n,s);for(let pt of Object.values(C))pt.dettaglio(!1),pt.fascio(0);e.shadowMap.needsUpdate=!0,e.render(n,s),await xc(),f=!0,t.pronta?.()}function A(){a=i.clientWidth||innerWidth,o=i.clientHeight||innerHeight;let G=Math.min(devicePixelRatio||1,2);(!l||l>G||A.m!==G)&&(l=Math.min(G,a*o*G*G>5e6?1.5:G),A.m=G),e.setPixelRatio(l),e.setSize(a,o,!1),s.aspect=a/o}let N=()=>a/o<.8,I=G=>new Re().setFromEuler(new Ue(-Math.PI/2,0,0)).multiply(new Re().setFromAxisAngle(un(0,0,1),G));function U(G,ht,ct,bt,ut,pt,zt=32){Math.abs(ut)>.1&&([ct,bt]=[bt,ct]);let Xt=Math.max(a-pt.l-pt.r,80),z=Math.max(o-pt.t-pt.b,80),pe=Math.max(ct/Xt,bt/z),te=pe*o/2/Math.tan(zt*Math.PI/360);return{p:un(G,te+5.45,ht),q:I(ut),fov:zt,ox:-(pt.l-pt.r)/2,oy:-(pt.t-pt.b)/2}}let V=G=>N()?U(0,.5,55,36,Math.PI/2,G):U(0,.6,54.5,35,0,G),j=(G,ht)=>{let ct=C[G].h,[bt,ut,pt,zt]=ct.box,Xt=N()&&ct.yaw?Math.sign(ct.yaw)*Math.PI/2:0;return U((bt+ut)/2,(pt+zt)/2,ut-bt+1,zt-pt+1,Xt,ht,38)},O=(G,ht)=>un(...fi(G,ht.s,ht.y+1.1,ht.d+.04)),J=(G,ht)=>{let ct=-ht.s,bt=Ds(G,0)-ht.d,ut=G.schermo.y+G.schermo.h/2-ht.y-1.1,pt=Math.hypot(ct,bt);return{y:Math.atan2(-ct,-bt)*.9,x:qi(Math.atan2(ut,pt)*.75-.065,-.15,.36)}},et=(G,ht,ct)=>new Re().setFromEuler(new Ue(ct,G.yaw+ht,0,"YXZ")),ot=()=>{let G=a/o;return G>=1.25?58:qi(2*Math.atan(Math.tan(36*Math.PI/180)/G)*180/Math.PI,58,84)};function St(G,ht){let ct=en.find(pe=>pe.id===G),bt=w[G][ht],ut=bt.d-Ds(ct,0),pt=Math.round(Math.abs(Math.atan2(bt.s,ut))*180/Math.PI),zt=Math.atan2(ct.schermo.y+ct.schermo.h-bt.y-1.1,Math.hypot(ut,bt.s))*180/Math.PI,Xt=bt.r/(ct.file-1),z=zt>38?"Schermo molto vicino":pt>24?"Visuale laterale":pt<=11&&Xt>=.4&&Xt<.95?"Visuale centrale ottimale":Xt>=.95?"Visuale panoramica":pt<=15?"Visuale centrale":"Buona visuale";return{ang:pt,dist:Math.hypot(ut,bt.s),nome:z}}function gt(G){S={...G},e.toneMappingExposure=G.esp,c.buio(G.edif),R.setRGB(.6,.43,.3).multiplyScalar(G.edif*G.edif),e.setClearColor(R),c.g.visible=G.edif>.004,r.intensity=5.2;for(let ht of Object.values(C)){let ct=!d||ht.h.id===d,bt=1+.75*ht.acceso,ut=ct?G.attiva:G.altre;ht.amb.uGuad.value.set(G.f*bt*ht.adatta,G.l*bt*(ht.h.vip?.62:1),G.c*(ct?1:.6),G.s*(ct?1:.6)),ht.buio(ut),ht.g.visible=ut>.004,ht.uSeat.uMappa.value=ct?G.mappa:1,ht.porteAperte(G.porte),ht.fascio(ct&&d?G.fascio:0)}}let Dt=G=>G<.5?4*G*G*G:1-(-2*G+2)**3/2;function it(G,ht,{dur:ct=1.6,via:bt=null,viaRuota:ut=0,inizio:pt,fine:zt}={}){_c.matches&&(ct=.01);let Xt={p:h.p.clone(),q:h.q.clone(),fov:h.fov,ox:h.ox,oy:h.oy},z={...S};pt?.(),x={t:0,dur:ct,passo(pe){let te=Dt(pe),de=1-te;bt?h.p.set(0,0,0).addScaledVector(Xt.p,de*de).addScaledVector(bt,2*de*te).addScaledVector(G.p,te*te):h.p.lerpVectors(Xt.p,G.p,te),h.q.slerpQuaternions(Xt.q,G.q,ut?Dt(qi(pe/ut,0,1)):te),h.fov=Bo(Xt.fov,G.fov,te),h.ox=Bo(Xt.ox,G.ox||0,te),h.oy=Bo(Xt.oy,G.oy||0,te);let _t={};for(let ge in ht)_t[ge]=Bo(z[ge],ht[ge],te);gt(_t)},fine:zt}}let vt={l:0,r:0,t:0,b:0},At={prepara:b,posti:w,sale:C,visuale:St,get pronta(){return f},get inVolo(){return!!x},margini(G){vt=G},visibile(G){g=G},consiglia(G){_=G||0},sopraSala(G){T=G||0},decolla(){(!g||p==="esterno"||p==="reception")&&(h.p.set(2.6,1.7,13.1),h.q.copy(new Re().setFromEuler(new Ue(0,.5,0,"YXZ"))),h.fov=54,h.ox=h.oy=0,d=null,gt(oi.pianta))},pianta(G){let ht=V(vt),ct=h.p.y<6,bt=d;p="pianta",Mt(bt,!1),it(ht,oi.pianta,{dur:ct?2.6:1.7,via:ct?un(1,ht.p.y*.42,11):null,viaRuota:ct?.72:0,fine:()=>{d=null,gt(oi.pianta),G?.()}})},atterra(G){p="reception",d=null,it({p:un(2.6,1.7,13.1),q:new Re().setFromEuler(new Ue(0,.5,0,"YXZ")),fov:54},oi.pianta,{dur:1.9,via:un(1,14,11),fine:G})},sala(G,ht){let ct=j(G,vt),bt=p==="pov",ut=d!==G;p="sala",ut&&(d=G),T=0;let pt=C[G];it(ct,oi.sala,{dur:bt?1.35:h.p.y<6?2.7:1.5,via:bt?h.p.clone().add(un(0,ct.p.y*.55,0)):h.p.y<6?un(0,ct.p.y*1.5,10):null,viaRuota:h.p.y<6&&!bt?.6:0,inizio:()=>{pt.uSeat.uMia.value=-1,c.g.visible=!0},fine:()=>{pt.dettaglio(!0);for(let zt in C)+zt!==G&&C[zt].dettaglio(!1);ht?.()}})},siedi(G,ht,ct){let bt=C[G],ut=w[G][ht],pt=J(bt.h,ut),zt={p:O(bt.h,ut),q:et(bt.h,pt.y,pt.x),fov:ot()};p="pov",d=G,Object.assign(v,{y:pt.y,x:pt.x,vy:0,vx:0,fov:zt.fov,meta:null,id:G,i:ht}),F=0,bt.dettaglio(!0);let Xt=un(...fi(bt.h,ut.s*.8,0,ut.d+1.6));bt.uSeat.uHover.value=-1,it(zt,oi.pov,{dur:1.35,via:un(Xt.x,Math.max(h.p.y*.42,5),Xt.z),fine:()=>{bt.uSeat.uMia.value=ht,ct?.()}})},guarda(G){let ht=C[v.id];if(!ht)return;let ct=w[v.id][v.i];if(F=0,G==="schermo"){let bt=J(ht.h,ct);v.meta={...bt,fov:ot()}}else if(G==="proiettore"){let bt=.12-ct.s,ut=ht.h.D-.1-ct.d;v.meta={y:Math.atan2(-bt,-ut),x:qi(Math.atan2(3.85-ct.y-1.1,Math.hypot(bt,ut))*.5-.04,-.1,.42),fov:Math.min(ot()+12,84)}}else v.meta=null,F=1;if(v.meta){let bt=v.meta.y-v.y;v.meta.y-=Math.round(bt/(2*Math.PI))*2*Math.PI}v.vx=v.vy=0},trascina(G,ht){F=0,v.meta=null;let ct=h.fov*Math.PI/180/o;v.y+=G*ct,v.x=qi(v.x+ht*ct,-.44,.785),v.vy=G*ct*60,v.vx=ht*ct*60},ferma(){F=0,v.vx=v.vy=0,v.meta=null},zoom(G){v.fov=qi(v.fov+G,32,84),v.meta&&(v.meta.fov=v.fov)},get angolo(){return v.y},smorza(G){let ht=C[d];ht&&ht.buio(G)},stati(G,ht){let ct=C[G];if(ct){for(let bt=0;bt<ct.posti.length;bt++)ct.stato.array[bt]=ht(bt);ct.stato.needsUpdate=!0}},spegni(){for(let G of Object.values(C))G.uSeat.uHover.value=-1},hover(G,ht){let ct=C[G]?.uSeat;ct&&ct.uHover.value!==ht&&(ct.uHover.value=ht,ct.uAlza.value=0)},punta(G,ht){E.x=G/a*2-1,E.y=1-ht/o*2},raggio(G,ht){return Ht.setFromCamera(new ee(G/a*2-1,1-ht/o*2),s),Ht.ray},salaSotto(G,ht){let ct=At.raggio(G,ht),bt=(1.5-ct.origin.y)/ct.direction.y,ut=ct.origin.x+ct.direction.x*bt,pt=ct.origin.z+ct.direction.z*bt;return en.find(zt=>ut>zt.box[0]&&ut<zt.box[1]&&pt>zt.box[2]&&pt<zt.box[3])?.id||0},postoSotto(G,ht,ct){return C[G].colpita(At.raggio(ht,ct))},proietta(G,ht,ct,bt){let ut=un(...fi(en.find(pt=>pt.id===G),ht,ct,bt)).project(s);return[(ut.x+1)/2*a,(1-ut.y)/2*o]},ridimensiona(){A(),!(!f||x)&&(p==="pianta"&&Object.assign(h,V(vt)),p==="sala"&&Object.assign(h,j(d,vt)),p==="pov"&&(v.fov=ot()))}},Ht=new ar,Mt=(G,ht)=>{G&&C[G]&&C[G].dettaglio(ht)},Vt=0,Y=0,st=0,wt=0,Lt=0,It=!1;function Nt(G){requestAnimationFrame(Nt);let ht=Math.min((G-Vt)/1e3,.05),ct=G-Vt;if(Vt=G,!f||!g)return;if(Ts.uT.value+=ht,ct<200&&!x&&!It&&(Y+=ct,++st>=40)){let ut=Y/st;Y=st=0;let pt=zt=>{l=zt,e.setPixelRatio(l),e.setSize(a,o,!1)};wt?(ut>Lt*.88&&(pt(wt),It=!0),wt=0):ut>24&&l>.8&&(wt=l,Lt=ut,pt(Math.max(l*.75,.8)))}if(x){if(x.t+=ht/x.dur,x.passo(Math.min(x.t,1)),x.t>=1){let ut=x.fine;x=null,ut?.()}}else if(p==="pov"){let ut=v,pt=1-Math.exp(-ht*5);if(ut.meta)ut.y+=(ut.meta.y-ut.y)*pt,ut.x+=(ut.meta.x-ut.x)*pt,ut.fov+=(ut.meta.fov-ut.fov)*pt,Math.abs(ut.meta.y-ut.y)+Math.abs(ut.meta.x-ut.x)<.001&&(ut.meta=null);else if(F)ut.y+=ht*.42*Math.min(F,1),F+=ht*.42,ut.x+=(.06-ut.x)*pt*.3,F>1+2*Math.PI&&At.guarda("schermo");else{ut.y+=ut.vy*ht,ut.x=qi(ut.x+ut.vx*ht,-.44,.785);let zt=Math.exp(-ht*5.5);ut.vy*=zt,ut.vx*=zt}h.q.copy(et(C[ut.id].h,ut.y,ut.x)),h.fov+=(ut.fov-h.fov)*pt}for(let ut of Object.values(C)){let pt=p==="pianta"&&T===ut.h.id?1:0;Math.abs(pt-ut.acceso)>.002&&(ut.acceso+=(pt-ut.acceso)*(1-Math.exp(-ht*9)),x||gt(S));let zt=ut.uSeat;zt.uHover.value>=0&&(zt.uAlza.value+=(1-zt.uAlza.value)*(1-Math.exp(-ht*16)))}let bt=_&&p==="pianta"&&!x&&en.find(ut=>ut.id===_);if(u.visible=!!bt,bt){let[ut,pt,zt,Xt]=bt.box;u.position.x=(ut+pt)/2,u.position.z=(zt+Xt)/2,u.scale.set(pt-ut+.5,1,Xt-zt+.5),u.material.opacity=_c.matches?.9:.55+.4*Math.sin(G*.0032)}E.sx+=(E.x-E.sx)*(1-Math.exp(-ht*4)),E.sy+=(E.y-E.sy)*(1-Math.exp(-ht*4)),s.position.copy(h.p),s.quaternion.copy(h.q),p==="pianta"&&!x&&!_c.matches&&(s.position.x+=E.sx*.7,s.position.z-=E.sy*.7),s.fov=h.fov,Math.abs(h.ox)+Math.abs(h.oy)>.3?s.setViewOffset(a,o,h.ox,h.oy,a,o):s.clearViewOffset(),s.updateProjectionMatrix(),s.updateMatrixWorld(),e.render(n,s),t.fotogramma?.(p,!!x)}return requestAnimationFrame(Nt),At._={r:e,scene:n,cam:s,posa:h,sguardo:v,LUCE:oi,applica:gt,get luce(){return S},get dpr(){return l}},At}var Zt=(i,t=document)=>t.querySelector(i),$n=(i,t=document)=>[...t.querySelectorAll(i)],En=document.body,nd=i=>String(i).padStart(2,"0"),Xe=Zt("#scena"),q={atto:"esterno",genere:"Tutti",film:null,sala:null,orari:Object.fromEntries(Li.map(i=>[i.sala,i.orari[0][0]])),posto:null,carrello:null,bar:{},emesso:!1},je=i=>en.find(t=>t.id===i),$i=(i,t)=>{let e=Ot.posti[i][t];return{fila:e.fila,n:e.n,breve:e.fila+e.n,lungo:`Fila ${e.fila} \xB7 Posto ${nd(e.n)}`}},Ot=null,zo=!1,vc={};function br(i,t){let e=i+t;if(vc[e])return vc[e];let n=je(i),s=Zn(i).orari.find(u=>u[0]===t)[1],r=n.file*n.posti,a=r-s,o=i*9973+parseInt(t)*389+ +t.slice(3)*31,l=()=>(o=o*48271%2147483647,o/2147483647);for(let u=0;u<9;u++)l();let c=new Set;for(let u=0;a>0&&u<4e3;u++){let f=Math.min(a,n.vip?2:[1,2,2,2,3,4][l()*6|0]),d=Math.min(n.file-1,Math.max(0,Math.round((.62+(l()+l()-1)*.75)*(n.file-1)))),p=Math.round((.5+(l()+l()-1)*.8)*(n.posti-f));if(n.vip&&(p-=p%2),p<0||p+f>n.posti)continue;let x=Array.from({length:f},(S,g)=>d*n.posti+p+g);x.some(S=>c.has(S))||(x.forEach(S=>c.add(S)),a-=f)}for(let u=0;a>0;u=(u+7)%r)c.has(u)||(c.add(u),a--);return vc[e]=c}var Er=(i,t)=>q.carrello&&q.carrello.sala===i&&q.carrello.ora===t?q.carrello.posti:[],ko=(i,t)=>je(i).file*je(i).posti-br(i,t).size-Er(i,t).length;function Sc(i){let t=br(i,q.orari[i]),e=Er(i,q.orari[i]);Ot?.stati(i,n=>e.includes(n)?2:t.has(n)?1:0)}function Tr(){window.parent!==window&&window.parent.postMessage({source:"cinema-guide",stage:q.atto,hallId:q.sala||null,film:(q.sala?Zn(q.sala):q.film)?.titolo||null,seat:q.posto!==null&&q.sala?$i(q.sala,q.posto).lungo:null},"*")}function yc(i){let t=innerWidth,e=t<720;return e&&innerHeight<=520?i==="pianta"?{l:6,r:6,t:84,b:8}:{l:20,r:6,t:Zt("#barra-sala").offsetHeight+54,b:8}:i==="pianta"?{l:e?8:16,r:e?8:16,t:e?112:118,b:e?16:28}:{l:e?26:44,r:e?10:28,t:(Zt("#barra-sala").offsetHeight||130)+64,b:e?70:74}}function De(i,t={}){let e=q.atto;if("sala"in t&&(q.sala=t.sala),"posto"in t&&(q.posto=t.posto),["esterno","reception","pianta"].includes(i)&&(q.posto=null,i!=="pianta"&&(q.sala=null)),["pianta","sala","pov"].includes(i)&&!Ot?.pronta){id(()=>De(i,t));return}q.atto=i,En.dataset.atto=i,En.classList.remove("arrivata"),Vo();let n=()=>{q.atto===i&&En.classList.add("arrivata")},s=e==="esterno"||e==="reception";i==="pianta"?(q.sala=null,l_(),Ot.margini(yc("pianta")),Ot.consiglia(q.film?.sala),s&&Ot.decolla(),Ot.visibile(!0),Ot.pianta(n)):i==="sala"?(sd(),en.forEach(a=>Sc(a.id)),Ot.margini(yc("sala")),s&&Ot.decolla(),Ot.visibile(!0),Ot.sala(q.sala,n)):i==="pov"?(u_(),Ot.visibile(!0),e==="conferma"?(Ot.smorza(1),n()):Ot.siedi(q.sala,q.posto,n)):i==="conferma"?(Mc(),Ot.smorza(.3),n()):(!s&&i==="reception"?Ot.atterra(()=>{q.atto==="reception"&&Ot.visibile(!1)}):s||setTimeout(()=>{q.atto===i&&Ot?.visibile(!1)},900),n()),bc(),Tr();let r={esterno:"#esterno h1",reception:"#reception h2",pianta:"#pianta h2",sala:"#barra-sala h2",conferma:"#conferma h2"}[i];r&&e!==i&&setTimeout(()=>Zt(r)?.focus({preventScroll:!0}),60),i==="pov"&&setTimeout(()=>Xe.focus({preventScroll:!0}),60)}var Sr=null;function id(i){Sr=i,En.classList.add("in-attesa"),Zt("#attesa span").textContent=zo?"Questo browser non riesce ad aprire la vista 3D. Prova con Chrome o Edge aggiornati.":"Accendo le luci delle cinque sale\u2026",zo&&setTimeout(()=>En.classList.remove("in-attesa"),5e3)}function bc(){let i=[["reception","Reception"],["pianta","Le 5 sale"]];q.sala&&i.push(["sala",je(q.sala).nome]),q.posto!==null&&q.sala&&i.push(["pov","Posto "+$i(q.sala,q.posto).breve]),Zt("#percorso").innerHTML=i.map(([n,s])=>`<button type="button" data-a="${n}" ${n===q.atto||q.atto==="conferma"&&n==="pov"?'aria-current="step"':""}>${s}</button>`).join("");let t=q.carrello?.posti.length||0,e=Zt("#carrello");e.hidden=!t||q.atto==="conferma",e.textContent=t===1?"1 posto scelto":t+" posti scelti"}Zt("#percorso").addEventListener("click",i=>{let t=i.target.closest("button")?.dataset.a;t&&t!==q.atto&&!Ot?.inVolo&&De(t)});Zt("#marchio").addEventListener("click",()=>De("esterno"));Zt("#carrello").addEventListener("click",()=>{if(!Ot.inVolo)if(q.atto==="pov"||q.atto==="conferma")De("conferma");else{q.sala=q.carrello.sala,q.orari[q.sala]=q.carrello.ora,q.posto=q.carrello.posti.at(-1),q.emesso=!1,De("pov");let i=setInterval(()=>{Ot.inVolo||(clearInterval(i),q.atto==="pov"&&De("conferma"))},80)}});$n("[data-vai]").forEach(i=>i.addEventListener("click",()=>{Ot?.inVolo||De(i.dataset.vai)}));Zt("#generi").innerHTML=Hc.map(i=>`<button type="button" aria-pressed="${i==="Tutti"}">${i}</button>`).join("");Zt("#generi").addEventListener("click",i=>{let t=i.target.closest("button");t&&(q.genere=t.textContent,$n("#generi button").forEach(e=>e.setAttribute("aria-pressed",e===t)),q.film&&q.genere!=="Tutti"&&q.film.genere!==q.genere&&(q.film=null,Ho()),Ec())});function Ec(){let i=Li.filter(t=>q.genere==="Tutti"||t.genere===q.genere);Zt("#programma").classList.toggle("singolo",i.length===1),Zt("#programma").innerHTML=i.map(t=>{let e=je(t.sala);return`<article class="${q.film===t?"scelto":""}" style="--sala:${e.velluto}"><img src="assets/web/${t.img}.webp" alt="Locandina di ${t.titolo}" width="1800" height="1012"><div class="scheda"><h3>${t.titolo}</h3><p class="dati">${t.genere}, ${t.durata}</p><p class="trama">${t.trama}</p><p class="tecnica">${e.nome} <b>${e.tag}</b></p></div><div class="orari" role="group" aria-label="Orari di ${t.titolo}">${t.orari.map(([n])=>`<button type="button" data-f="${t.sala}" data-o="${n}" aria-pressed="${q.film===t&&q.orari[t.sala]===n}">${n}<small>${ko(t.sala,n)} liberi</small></button>`).join("")}</div></article>`}).join("")}Zt("#programma").addEventListener("click",i=>{let t=i.target.closest("[data-o]");t&&(q.film=Zn(+t.dataset.f),q.orari[q.film.sala]=t.dataset.o,$n("#programma article").forEach(e=>{let n=e.contains(t);e.classList.toggle("scelto",n),$n("[data-o]",e).forEach(s=>s.setAttribute("aria-pressed",s===t))}),Ho(),Tr())});function Ho(){let i=q.film,t=Zt("#invito");if(t.classList.toggle("vuoto",!i),!i){Zt("p",t).textContent="Scegli un film e un orario: ti dico in che sala \xE8 e quanti posti restano.";return}let e=q.orari[i.sala];Zt("p",t).innerHTML=`<strong>${i.titolo}</strong> \xE8 in programmazione in <strong>${je(i.sala).nome}</strong> alle <strong>${e}</strong> (${ko(i.sala,e)} posti disponibili). Vuoi sollevarti sulla pianta del multisala e vedere i posti rimasti?`,Zt("#diretto").textContent=`Vai subito in ${je(i.sala).nome} \u2192`}Zt("#solleva").addEventListener("click",()=>De("pianta"));Zt("#diretto").addEventListener("click",()=>De("sala",{sala:q.film.sala}));function l_(){Zt("#etichette").innerHTML=en.map(i=>{let t=Zn(i.id),e=q.film===t;return`<button type="button" class="etichetta${e?" consigliata":""}" data-id="${i.id}" style="--sala:${i.velluto}">${e?"<em>Consigliata per il tuo film</em>":""}<span class="testa">${i.nome} <b>${i.tag}</b></span><img src="assets/web/${t.img}.webp" alt=""><span class="film">${t.titolo}</span><span class="tempi">${t.orari.map(n=>`<i>${n[0]}</i>`).join("")}</span><span class="liberi"><b>${ko(i.id,q.orari[i.id])}</b>/${i.file*i.posti} liberi</span></button>`}).join("")}Zt("#etichette").addEventListener("click",i=>{let t=i.target.closest("button");t&&!Ot.inVolo&&De("sala",{sala:+t.dataset.id})});var wr=i=>{Ot?.sopraSala(i),$n(".etichetta").forEach(t=>t.classList.toggle("sopra",+t.dataset.id===i)),Xe.style.cursor=i?"pointer":""};Zt("#etichette").addEventListener("pointerover",i=>{let t=i.target.closest("button");t&&wr(+t.dataset.id)});Zt("#etichette").addEventListener("focusin",i=>wr(+i.target.dataset.id));Zt("#etichette").addEventListener("pointerleave",()=>wr(0));function sd(){let i=je(q.sala),t=Zn(q.sala),e=q.orari[q.sala];Zt("#barra-sala").style.setProperty("--sala",i.velluto),Zt("#barra-sala h2").innerHTML=`${i.nome} <b>${i.tag}</b>`,Zt("#barra-sala .film").textContent=t.titolo,Zt("#barra-sala .conto").textContent=`${ko(q.sala,e)} posti liberi su ${i.file*i.posti}, ${di(i.prezzo)} a posto`,Zt("#ore-sala").innerHTML=t.orari.map(([n])=>`<button type="button" aria-pressed="${n===e}">${n}</button>`).join(""),Zt("#legenda").style.setProperty("--sala",i.velluto),Zt("#file").innerHTML=Array.from({length:i.file},(n,s)=>`<span>${Yo[s]}</span>`).join(""),Yn=-1,c_()}function c_(){Zt("#spunte").innerHTML=q.sala?Er(q.sala,q.orari[q.sala]).map(i=>`<span data-i="${i}">\u2713</span>`).join(""):""}Zt("#ore-sala").addEventListener("click",i=>{let t=i.target.closest("button");t&&(q.orari[q.sala]=t.textContent,Sc(q.sala),sd(),Vo(),Tr())});var Yi=Zt("#tip"),rd=-1,Yn=-1;function Vo(){Yi.hidden=!0,rd=-1,Ot?.spegni()}function Tc(i,t,e){let n=br(q.sala,q.orari[q.sala]).has(i),s=Er(q.sala,q.orari[q.sala]).includes(i),r=$i(q.sala,i),a=je(q.sala);rd=i,Ot.hover(q.sala,n||s?-1:i),Xe.style.cursor=n?"not-allowed":"pointer",Yi.innerHTML=`<b>${r.lungo}</b><span>${a.nome}, ${n?"occupato":s?"gi\xE0 scelto da te":"libero, "+di(a.prezzo)}</span>${n||s?"":`<span class="vista">${Ot.visuale(q.sala,i).nome}</span>`}`,Yi.className=n?"pieno":s?"mio":"",Yi.hidden=!1;let o=Yi.getBoundingClientRect();Yi.style.transform=`translate(${Math.round(Math.min(Math.max(t-o.width/2,8),innerWidth-o.width-8))}px,${Math.round(e-o.height-18<8?e+26:e-o.height-18)}px)`}function ad(i){i<0||Ot.inVolo||br(q.sala,q.orari[q.sala]).has(i)||(q.emesso=!1,De("pov",{posto:i}))}function u_(){let i=je(q.sala),t=$i(q.sala,q.posto),e=Ot.visuale(q.sala,q.posto),n=Er(q.sala,q.orari[q.sala]).includes(q.posto);Zt("#hud .dove").textContent=`${i.nome} \xB7 ${t.lungo}`,Zt("#hud .come").textContent=`Angolo ${e.ang}\xB0 \xB7 ${e.nome}`,Zt("#hud .prezzo").textContent=di(i.prezzo),Zt("#conferma-posto").textContent=n?"Vai al riepilogo":"\u2713 Conferma questo posto"}Zt("#cambia").addEventListener("click",()=>{Ot.inVolo||De("sala",{posto:null})});$n("[data-guarda]").forEach(i=>i.addEventListener("click",()=>{Ot.guarda(i.dataset.guarda),En.classList.add("mosso")}));Zt("#conferma-posto").addEventListener("click",()=>{if(Ot.inVolo)return;let i=q.orari[q.sala];q.avviso="",q.carrello&&(q.carrello.sala!==q.sala||q.carrello.ora!==i)&&(q.avviso=`Una prenotazione vale per un solo spettacolo: ho liberato i posti di ${Zn(q.carrello.sala).titolo} delle ${q.carrello.ora}.`,q.carrello=null),q.carrello||={sala:q.sala,ora:i,posti:[]},q.carrello.posti.includes(q.posto)||q.carrello.posti.push(q.posto),De("conferma")});var od=()=>q.carrello.posti.length*je(q.carrello.sala).prezzo+Cr.reduce((i,t)=>i+(q.bar[t.id]||0)*t.prezzo,0);function Mc(){let i=q.carrello,t=je(i.sala),e=Zn(i.sala),n=Zt("#foglio");if(q.emesso)return ld();n.innerHTML=`<h2 tabindex="-1">${i.posti.length===1?"Il posto \xE8 tuo":"I posti sono tuoi"}</h2>${q.avviso?`<p class="avviso">${q.avviso}</p>`:""}<p class="spettacolo"><strong>${e.titolo}</strong><br>Oggi alle ${i.ora}, ${t.nome} ${t.tag}</p><ul class="righe">${i.posti.map(s=>`<li><span>${$i(i.sala,s).lungo}</span><span>${di(t.prezzo)}</span><button type="button" data-togli="${s}" aria-label="Togli ${$i(i.sala,s).lungo}">Togli</button></li>`).join("")}</ul><button type="button" class="secondo largo" id="altro">+ Aggiungi un altro posto</button>
  <h3>Dal bar, se vuoi</h3><ul class="righe bar">${Cr.map(s=>`<li><span>${s.nome}<small>${s.nota}</small></span><span>${di(s.prezzo)}</span><span class="quanti"><button type="button" data-bar="${s.id}" data-d="-1" aria-label="Uno in meno: ${s.nome}" ${q.bar[s.id]?"":"disabled"}>\u2212</button><output>${q.bar[s.id]||0}</output><button type="button" data-bar="${s.id}" data-d="1" aria-label="Uno in pi\xF9: ${s.nome}">+</button></span></li>`).join("")}</ul><p class="totale"><span>Totale</span><strong>${di(od())}</strong></p><button type="button" class="primo largo" id="completa">Completa la prenotazione</button><button type="button" class="testo largo" id="torna-posto">Torna a sedere</button>`}function ld(){let i=q.carrello,t=je(i.sala),e=Zn(i.sala),n=i.posti.map(u=>$i(i.sala,u)),s="LUM-"+(1e3+(i.sala*1733+i.posti.reduce((u,f)=>u*31+f+7,11)+parseInt(i.ora)*97)%9e3),r=kc(0,"M");r.addData(`LUMINA ${s} | DEMO | ${t.nome} ${i.ora} | ${n.map(u=>u.breve).join(" ")}`),r.make();let a=r.getModuleCount(),o="";for(let u=0;u<a;u++)for(let f=0;f<a;f++)r.isDark(u,f)&&(o+=`M${f} ${u}h1v1h-1z`);let l=new Intl.DateTimeFormat("it-IT",{weekday:"long",day:"numeric",month:"long"}).format(new Date),c=Cr.filter(u=>q.bar[u.id]).map(u=>`${q.bar[u.id]} \xD7 ${u.nome}`).join(", ");Zt("#foglio").innerHTML=`<h2 tabindex="-1">Buona visione</h2><article class="biglietto" style="--sala:${t.velluto}"><img src="assets/web/${e.img}.webp" alt=""><div class="corpo"><p class="insegna">LUMINA</p><h3>${e.titolo}</h3><p>${l}</p><dl><div><dt>Ore</dt><dd>${i.ora}</dd></div><div><dt>Sala</dt><dd>${nd(t.id)}</dd></div><div class="lungo"><dt>${n.length>1?"Posti":"Posto"}</dt><dd>${n.map(u=>u.breve).join(", ")}</dd></div></dl>${c?`<p class="dal-bar">Al bar: ${c}</p>`:""}</div><div class="strappo"><svg viewBox="-2 -2 ${a+4} ${a+4}" role="img" aria-label="Codice QR dimostrativo"><path d="${o}"/></svg><p><b>${s}</b><br>Totale ${di(od())}<br><small>Prenotazione simulata locale: nessun dato \xE8 stato inviato e nessun importo addebitato.</small></p></div></article><button type="button" class="primo largo" id="nuova">Nuova prenotazione</button>`,Zt("#conferma").scrollTop=0}Zt("#foglio").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=q.carrello;if(t.dataset.togli){if(e.posti=e.posti.filter(n=>n!==+t.dataset.togli),q.avviso="",!e.posti.length){q.carrello=null,De("sala",{posto:null});return}e.posti.includes(q.posto)||(q.posto=e.posti.at(-1)),Mc(),bc()}else if(t.dataset.bar){q.bar[t.dataset.bar]=Math.min(9,Math.max(0,(q.bar[t.dataset.bar]||0)+ +t.dataset.d));let n=`[data-bar="${t.dataset.bar}"][data-d="${t.dataset.d}"]`;Mc();let s=Zt(n);(s.disabled?s.parentNode.lastElementChild:s).focus()}else t.id==="altro"?De("sala",{posto:null,sala:e.sala}):t.id==="completa"?(q.emesso=!0,ld(),Zt("#foglio h2").focus(),Tr()):t.id==="torna-posto"?De("pov"):t.id==="nuova"&&(q.carrello=null,q.bar={},q.emesso=!1,q.film=null,q.genere="Tutti",$n("#generi button").forEach((n,s)=>n.setAttribute("aria-pressed",!s)),Ho(),Ec(),De("reception"))});var bn=null,cd=i=>{let t=Xe.getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};Xe.addEventListener("pointerdown",i=>{!Ot||!i.isPrimary||(bn={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY},q.atto==="pov"&&(Xe.setPointerCapture(i.pointerId),Ot.ferma(),Xe.classList.add("presa")))});Xe.addEventListener("pointermove",i=>{if(!Ot?.pronta)return;let[t,e]=cd(i);if(q.atto==="pov"){bn&&!Ot.inVolo&&(Ot.trascina(i.clientX-bn.x,i.clientY-bn.y),bn.x=i.clientX,bn.y=i.clientY,Math.abs(i.clientX-bn.x0)>30&&En.classList.add("mosso"));return}if(!(Ot.inVolo||i.pointerType==="touch")){if(q.atto==="pianta")Ot.punta(t,e),wr(Ot.salaSotto(t,e));else if(q.atto==="sala"){let n=Ot.postoSotto(q.sala,t,e);n>=0?Tc(n,t,e):(Vo(),Xe.style.cursor="")}}});Xe.addEventListener("pointerup",i=>{if(!bn)return;let t=Math.hypot(i.clientX-bn.x0,i.clientY-bn.y0)<9;if(bn=null,Xe.classList.remove("presa"),!t||Ot.inVolo)return;let[e,n]=cd(i);if(q.atto==="pianta"){let s=Ot.salaSotto(e,n);s&&De("sala",{sala:s})}else if(q.atto==="sala"){let s=Ot.postoSotto(q.sala,e,n);s>=0&&br(q.sala,q.orari[q.sala]).has(s)?Tc(s,e,n):ad(s)}});Xe.addEventListener("pointercancel",()=>{bn=null,Xe.classList.remove("presa")});Xe.addEventListener("pointerleave",()=>{q.atto==="sala"&&Vo(),q.atto==="pianta"&&!document.querySelector(".etichetta:hover")&&wr(0)});Xe.addEventListener("wheel",i=>{q.atto==="pov"&&(i.preventDefault(),Ot.zoom(Math.sign(i.deltaY)*3))},{passive:!1});addEventListener("keydown",i=>{if(i.key==="Escape"&&!Ot?.inVolo){let e={conferma:"pov",pov:"sala",sala:"pianta",pianta:"reception",reception:"esterno"}[q.atto];e&&!(q.atto==="conferma"&&q.emesso)&&De(e,e==="sala"?{posto:null}:{});return}if(document.activeElement!==Xe||!Ot?.pronta||Ot.inVolo)return;let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[i.key];if(q.atto==="pov"&&t&&(i.preventDefault(),Ot.trascina(-t[0]*26,-t[1]*18),En.classList.add("mosso")),q.atto==="sala"){let e=je(q.sala);if(t){if(i.preventDefault(),Yn<0)Yn=Math.floor(e.file/2)*e.posti+Math.floor(e.posti/2);else{let a=Math.min(e.file-1,Math.max(0,Math.floor(Yn/e.posti)+t[1])),o=Math.min(e.posti-1,Math.max(0,Yn%e.posti+t[0]));Yn=a*e.posti+o}let n=Ot.posti[q.sala][Yn],[s,r]=Ot.proietta(q.sala,n.s,n.y+.9,n.d);Tc(Yn,s,r),Zt("#voce").textContent=Yi.innerText}else(i.key==="Enter"||i.key===" ")&&Yn>=0&&(i.preventDefault(),ad(Yn))}});function h_(i,t){if(q.atto==="pianta")for(let e of $n(".etichetta")){let n=je(+e.dataset.id),[s,r]=n.yaw?Ot.proietta(n.id,-Math.sign(n.yaw)*-n.W*.36,1,n.D*.52):Ot.proietta(n.id,0,0,4.1);e.style.transform=`translate(-50%,-50%) translate(${s.toFixed(1)}px,${r.toFixed(1)}px)`}if(q.atto==="sala"&&!t){let e=je(q.sala);$n("#file span").forEach((n,s)=>{let[r,a]=Ls(e,s,-$o(e)-.42),[o,l]=Ot.proietta(e.id,r,e.fondo+s*e.rise+.6,a);n.style.transform=`translate(-50%,-50%) translate(${o}px,${l}px)`}),$n("#spunte span").forEach(n=>{let s=Ot.posti[q.sala][+n.dataset.i],[r,a]=Ot.proietta(e.id,s.s,s.y+.6,s.d);n.style.transform=`translate(-50%,-50%) translate(${r}px,${a}px)`})}}var ed;addEventListener("resize",()=>{clearTimeout(ed),ed=setTimeout(()=>{Ot&&((q.atto==="pianta"||q.atto==="sala")&&Ot.margini(yc(q.atto)),Ot.ridimensiona())},80)});matchMedia("(hover:hover) and (prefers-reduced-motion: no-preference)").matches&&addEventListener("pointermove",i=>{(q.atto==="esterno"||q.atto==="reception")&&(En.style.setProperty("--px",(i.clientX/innerWidth-.5).toFixed(3)),En.style.setProperty("--py",(i.clientY/innerHeight-.5).toFixed(3)))});Ec();Ho();bc();Tr();En.classList.add("viva");try{Ot=td(Xe,{fotogramma:h_,pronta(){en.forEach(t=>Sc(t.id)),En.classList.remove("in-attesa");let i=Sr;Sr=null,i?.()}}),Ot.prepara().catch(i=>{console.error(i),zo=!0,Sr&&id(Sr)}),location.search.includes("debug")&&(window.lumina={S:q,scena:Ot,vai:De})}catch(i){console.error(i),zo=!0}})();
