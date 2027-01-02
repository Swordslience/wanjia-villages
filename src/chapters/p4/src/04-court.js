
const vaultMat=flat(0xaa9d86,{map:tex('bj_flagstone_diff'),side:T.DoubleSide})
function vault(g,a,z,w,H,depth){
 let s=new T.Shape()
 s.moveTo(-w-.192,0);s.lineTo(-w-.192,H);s.lineTo(w+.192,H);s.lineTo(w+.192,0);s.lineTo(w,0)
 s.lineTo(w,H-w-.23);s.absarc(0,H-w-.23,w,0,pi,false);s.lineTo(-w,0);s.closePath()
 let geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.024,bevelThickness:.015,bevelSegments:2})
 let o=mesh(g,geo,vaultMat);o.position.set(...at(a,0,0,z));o.rotation.y=a;o.userData.once=true
}
function entry(g,i){
 let a=i*D
 sector(g,pave,a-D/2,a+D/2,34.99,36.962,-.349,-.001,0xc9b391,4)
 let w=i?.96:1.138,H=i?2.76:3.235
 vault(g,a,36.298,w,H,.365)
 for(let s of [-1,1]){
  rbox(g,slate,a,(w+.266)*s,H*.5,36.534,.25,H,.298,0xdecfb8)
  stick(g,a,s*(w-.045),1.404,35.668,.14,2.81,1.118,0x78412a)
  for(let k=0;k<4;k++){
   rbox(g,metal,a,s*(w-.109),.32+.674*k,35.67,.032,.105,1.122,iron)
   for(let j=0;j<4;j++)rbox(g,metal,a,s*(w-.135),.32+.674*k,35.26+j*.264,.059,.062,.062,bronze,0,bud)
  }
  rod(g,a,31.061,s*1.208,1.69,.219,3.38,beam)
  lantern(g,a,s*.783,H-.538,36.81,1.25)
  rbox(g,slate,a,s*1.374,.208,36.667,.503,.42,.501,0xc4b297)
 }
 rbox(g,slate,a,0,H,36.448,w*2+.79,.188,.41,0xffe5ce)
 if(i)return
 for(let q of [-1,1]){
  const b=.033
  for(let j=0;j<3;j++){
   let u=q*(b+j*.035),v=q*(b+(j+1)*.035)
   sector(g,pale,min(u,v),max(u,v),36.43,36.559,.037,8.162,C(0xfff8ee,1.88),2)
   sector(g,pave,min(u,v),max(u,v),36.55,36.579,.012,.797,0xdbba97,2)
  }
  sector(g,pale,q>0?.119:-.14,q>0?.14:-.119,36.538,36.591,.804,8.224,0xc66959,2)
  rbox(g,slate,0,1.776*q,2.226,36.588,.518,3.944,.17,0xbda386)
  calligraphy(g,0,1.776*q,2.226,36.687,.432,3.814,q===1?'承前祖德勤與儉':'啟後孫謀讀與耕','#352115','#ffedd1',true)
  for(let k=0;k<11;k++){
 let x=4.29-.195*k,z=Math.sqrt(36.594**2-x*x)
 for(let j=0;j<4;j++)rbox(g,clay,0,x*q,7.73-.723*(1-k/10)**2+j*.067,z,.164,.051,.053,0x9f5440,[0,-q*.09,q*(.83-.061*k)])
 }


 }
 sector(g,pale,-.034,.034,36.387,36.567,3.233,8.193,C(0xfff9ec,1.94),4)
 sector(g,pale,-.139,.139,36.461,36.623,7.797,8.224,0xa35a47,9)
 rbox(g,timber,0,0,6.234,36.627,3.369,1.312,.134,0xba7350)
 calligraphy(g,0,0,6.234,36.71,3.143,1.141,'樓啟承','#2a1306','#e6b580')
 rbox(g,slate,0,0,4.302,36.6,1.699,.54,.122,0x816149)
 for(let j=0;j<3;j++)rbox(g,slate,0,0,-.076-.097*j,37.126+.444*j,4.64+j*.312,.153,.519,0xbdb19c)
}
const wellCenters=[polar(9*TA/40,21.81),polar(34*TA/40,22.23)]
const wellRim=new T.TorusGeometry(.643,.124,8,32).rotateX(pi/2)
function well(g,a,r){
 let [x,z]=polar(a,r)
 pole(g,x,.045,z,2.056,.11,0xb4a790,round,slate)
 for(let j=0;j<14;j++){
 let t=TA*j/14
 box(g,rock,x+sin(t)*.682,.339,z+cos(t)*.682,.32,.538,.218,cr(0xbead91),t)
 }
 add(g,wellRim,slate,x,.639,z,1,1.09,1,0xd0bfa7)
 pole(g,x,.328,z,1.24,.04,0x39716d,round,ceramic)
 pot(g,a,1.024,0,r+.163,.847,0x875436)
 for(let i=0;i<4;i++)add(g,ring,timber,x,.757+i*.023,z,1.33,.657,1.35,0xbd9152)
 ao(g,x,.017,z,3.32,3.32)
}
function tiledGable(g,z,w,d,e,h){
 for(let sign of [-1,1]){
  let t=Math.atan2(h-e,w/2),L=dist(h-e,w/2)
  box(g,tile,sign*w*.25,(e+h)*.5,z,L+.079,.156,d,0xb3aa9c,[0,0,-sign*t])
  for(let j=0;j<=Math.floor(d/.213);j++){
   let Z=z-d/2+j*.213
   span(g,tile,[0,h+.077,Z],[sign*w/2,e+.077,Z],.12,cr(0xbab5a0),oct)
   plank(g,[0,h-.122,Z],[sign*w/2,e-.122,Z],.085,beam)
  }
  for(let m of [-1,1])plank(g,[0,h-.143,z+m*d*.499],[sign*w*.5,e-.143,z+m*d*.499],.16,beam)
  wood(g,sign*w*.496,e-.138,z,.137,.228,d+.03)
 }
 box(g,tile,0,h+.166,z,.326,.306,d+.237,0xb1a897)
 for(let sign of [-1,1])wood(g,0,e-.104,z+sign*d*.425,w*.913,.24,.18,0xb07246)
}
function middle(g,roof){
 for(let s of [-1,1]){
  box(g,slate,1.174*s,1.534,16.38,.415,3.07,.487,0xd0b99b)
  box(g,rock,1.793*s,1.607,16.141,.86,3.26,.426,0x7c7c70)
  wood(g,s*1.772,1.727,16.419,.36,2.728,.151,0xb16638)
  box(g,clay,s*.903,1.62,16.641,.131,2.157,.022,0xb8240e)
  lantern(g,0,1.709*s,3.033,16.972,.918)
 }
 box(g,slate,0,2.822,16.38,2.335,.354,.481,0xd4bf9c)
 box(g,lime,0,3.318,16.334,4.545,.679,.647,C(0xffffff,2))
 calligraphy(g,0,0,3.33,16.667,1.744,.521,'樓一第州神','#31260f','#eedcc3')
 tiledGable(roof,14.76,5.43,4.991,3.793,4.86)
}
function innerRing(g,top,k,i,a,d){
 let [N,R,B,H]=spec.inner[k],l=a-d/2,r=a+d/2,gate=i===0||i===N/4||i===3*N/4,water=!k&&(i===9||i===34),w=2*Math.tan(d/2)
 let shell=k?3.126:4.534
 if(!gate&&!water){
  let windows=k?1:2
  for(let j=0;j<windows;j++){
   let h=shell/windows,y=.036+j*h
   for(let [p,sign] of [[R,1],[B,-1]]){
    let wide=p*w,co=cr(k?0xc8bbaa:0xc0b79f,.86,1.32)
    rbox(g,brick,a,0,y+h*.5,p,wide+.05,h+.014,.223,co)
    let f=p+sign*.127
    if(j===0){
     stick(g,a,0,1.038,f,1.221,2.076,.047,cr(0x955f3f,.62,1.18))
     for(let s of [-1,1])stick(g,a,s*.605,1.061,f+sign*.044,.105,2.122,.11,umber)
     stick(g,a,0,2.097,f+sign*.049,1.578,.174,.157,beam)
     stick(g,a,0,.948,f+sign*.029,.037,1.874,.047,0x593424)
     if(!k)for(let s of [-1,1])rbox(g,clay,a,s*.534,1.2,f+sign*.106,.092,1.384,.024,0x96251a)
    }else{
     rbox(g,i%4?timber:paper,a,0,y+1.17,f,1.04,1.152,.06,0xa67c54)
     for(let m=-3;m<=3;m++)stick(g,a,m*.158,y+1.161,f+sign*.062,.041,1.19,.046,umber)
     for(let m of [-1,1])stick(g,a,0,y+1.157+m*.583,f+sign*.056,1.223,.093,.126,beam)
    }
   }
  }
  sector(g,boards,l,r,B,R,2.196,2.29,0x9f896c,3)
 }
 if(!water){
 rbox(g,brick,l,0,shell/2,(R+B)/2,.155,shell,R-B,0xb4a989)
 if(gate)rbox(g,brick,r,0,shell/2,(R+B)/2,.155,shell,R-B,0x958877)
 }
 if(water){
 well(g,a,i===9?21.81:22.23)
 for(let s of [-1,1]){rbox(g,brick,a+s*d*.5,0,1.246,(R+B)*.5,.165,2.49,R-B-.08,0xb2a386)}
 return
 }
 if(i===0&&k){middle(g,top);return}
 if(!gate||!k){
  roofing(top,l,r,B-.525,(R+B)/2,R+.51,shell+.056,H,k?12:15,cr(0xccbfad,.78,1.06))
  for(let b of [B,R])stick(g,a,0,shell-.13,b,2*b*Math.tan(d/2)+.03,.151,.195,0xc79867)
 }
 if(gate){
 for(let s of [-1,1])rod(g,a,R,s*(w*R/2-.228),1.546,.219,3.092)
 if(!k){
 rbox(g,lime,a,0,3.673,R,w*R,1.669,.32,C(0xffffff,1.93))
 rbox(g,slate,a,0,2.732,R,3.712,.317,.476,0xaaa191)
 for(let s of [-1,1]){rbox(g,slate,a,1.424*s,1.306,R,.353,2.59,.468,0xc7b89d);lantern(g,a,1.089*s,2.379,R+.43,.828)}
 }
 }
}
function hall(g,top){
 altar(g)
 // Southern arc gallery leaves the centre under the open sky.
 for(let j=0;j<24;j++){
 let a=j*TA/24,d=TA/24
 if(j!==0&&j!==6&&j!==18)sector(g,pale,a-d/2,a+d/2,6.84,7.068,.022,2.94,C(0xfff0dc,1.69),3)
 if(j<7||j>=18)roofing(top,a-d/2,a+d/2,4.62,5.93,7.43,2.877,3.633,8,cr(0xd9ccbb))
 if((j<7||j>=18)&&j%2===0)rod(g,a-d/2,5.163,0,1.452,.208,2.91)
 }
 for(let s of [-1,1]){
  box(g,lime,s*3.69,1.776,-3.29,.218,3.582,5.473,C(0xfff1c9,1.96))
  box(g,slate,s*3.632,.501,-3.29,.259,1,5.45,0xb5afa2)
  for(let z of [-.372,-3.49,-5.571]){
   pole(g,s*3.126,1.837,z,.254,3.681,0xc38766,round)
   pole(g,s*3.126,.247,z,.42,.48,0xbcb39c,round,slate)
  }
  for(let z of [-.319,-2.41])lantern(g,0,s*2.47,2.817,z,.876)
  wood(g,s*2.611,.681,-4.906,1.1,.14,.61)
  for(let x of [2.21,3])wood(g,s*x,.34,-4.906,.115,.681,.413)
  box(g,clay,s*1.499,1.84,-5.363,.202,2.44,.058,0xa8220a)
  pot(g,0,s*.855,1.031,-3.264,.69,0x986838)
  pole(g,s*.611,1.268,-3.051,.066,.481,0xce2912)
  add(g,bud,wax,s*.611,1.542,-3.051,.057,.137,.056,0xffd671)
 }
 box(g,slate,0,.082,-2.72,7.508,.218,6.075,0xd0c1a8)
 box(g,lime,0,1.848,-5.614,7.39,3.584,.227,C(0xfff4d2,2.18))
 wood(g,0,1.786,-5.419,2.578,2.877,.174,0x782f1a)
 for(let j=-3;j<=3;j++)wood(g,.298*j,1.59,-5.286,.224,1.074,.165,0x492312)
 wood(g,0,.946,-3.244,2.654,.155,.816,0xcd7741)
 for(let x of [-1.132,1.132])for(let z of [-3.491,-3.019])wood(g,x,.53,z,.128,.773,.129,0x99451e)
 box(g,clay,0,.712,-2.839,1.15,.61,.022,0xa7230e)
 pot(g,0,0,1.026,-3.27,.566,0xb98c47)
 wood(g,0,3.465,-.303,7.42,.331,.29)
 calligraphy(g,0,0,3.321,-.124,2.56,.625,'香書德世','#ffd28b','#301712')
 calligraphy(g,0,0,2.982,-4.864,1.937,.468,'堂一濟濟','#f1be6e','#331813')
 for(let side of [-1,1]){
 for(let x of [1.57,2.116,2.641]){
  wood(g,x*side,1.803,-5.319,.099,2.808,.126,beam)
  for(let j=-4;j<=4;j++)wood(g,x*side,1.938+j*.245,-5.314,.543,.027,.054,beam)
 }
 for(let j=0;j<4;j++){
  let x=side*(1.583+j*.41)
  
  wood(g,3.498*side,2.096,-1.481-j*.854,.075,1.416,.77,umber)
  bambooScreen(g,side,j)
 }
 for(let j=0;j<4;j++)wood(g,side*(3.06-j*.112),2.982+j*.083,-.283,.121,.246,.212,beam)
 for(let x of [.3,.65,1.05])wood(g,side*x,1.706,-5.187,.035,.73,.018,bronze)
 ao(g,side*3.126,.192,-.396,1.59,1.59)
}
ao(g,0,.196,-3.31,4.48,1.82)
for(let z of [-1.18,-3.541,-5.32])wood(g,0,3.495,z,7.244,.283,.29,beam)
tiledGable(top,-2.987,8.63,7.717,3.682,5.063)
}



