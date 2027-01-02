const romanNoise=`float noise2(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float lineWidth(float x,float w,float aa){return smoothstep(w-aa,w+aa,x);}
`,romanFinish=` vec3 dx=dFdx(world),dy=dFdy(world);
 vec3 n=normalize(cross(dx,dy)+vec3(1.e-14));
 vec3 v=vec3(cameraPosition.x,-cameraPosition.z,cameraPosition.y)-world;
 float dist=max(length(v),.001);v/=dist;
 vec3 a=abs(n);
 vec3 p=world;
 vec2 uv=a.z>max(a.x,a.y)?p.xy:a.x>a.y?p.yz:p.xz;
 float col=tint.w*255.;
 int kind=int(col+.5);
 float cloth=0.,metal=0.,rough=.71,relief=0.;
 vec3 color=pow(tint.rgb,vec3(2.16));
 float grain=texture2D(t9,uv*.76).r-.63;
 float grit=texture2D(t6,uv*1.68).r-.67;
 float rock=texture2D(t1,uv*.58).g-.735;
 float roughness=texture2D(t13,uv*.237).r;
 float weather=(texture2D(t7,uv*.29).r-.61)*.67+grit*.26+grain*.28;
 vec2 grad=fwidth(uv);
 float px=max(grad.x,grad.y);
 float loss=1.-smoothstep(.02,.065,px);
 if(kind==2){
  vec2 u=uv+vec2(grain,grit)*.008;
  vec2 cell=u*vec2(2.53,10.24);
  cell.x+=mod(floor(cell.y),2.)*.49;
  float f=noise2(floor(cell));
  vec2 b=(.5-abs(fract(cell)-.5))*vec2(.395,.0977);
  float mortar=lineWidth(min(b.x,b.y),.008+grain*.004,min(.1,.002+px*.71));
  color*=vec3(.75+f*.36,.64+f*.51,.61+f*.47);
  color=mix(vec3(.49,.354,.239)*(.9+rock),color,mix(.817,mortar,loss));
  color*=1.+weather+grit*.37;
  relief=(mortar-.5)*.008*loss+grit*.003;
 }else if(kind==4||kind==17){
  vec2 w=kind==4?uv:uv.yx;
  float streak=texture2D(t5,w*vec2(.286,1.87)).r;
  color*=clamp(.98+1.054*(streak-.496)+weather*.48,.49,1.48);
  relief=(streak-.45)*.0041;rough=.57;
 }else if(kind==5){
  metal=.74;rough=.34; color*=.98+.55*grain+.42*rock;
 }else if(kind==6||kind==16){
  cloth=.47;
  color*=.91+weather*.43+grain*.71;
  relief=grain*.0013;
  if(kind==16){vec2 uv2=p.xy*vec2(9.,8.);color=mix(color,vec3(.62,.328,.122),.8*step(.8,abs(sin(uv2.x+uv2.y)*cos(uv2.x-uv2.y))));}
 }else if(kind>=18){
  float tile=float(kind-18);
  vec2 pp=(vec2(mod(tile,2.),1.-floor(tile*.5))+mix(vec2(.01),vec2(.99),st))*.5;
  color=pow(texture2D(wares,pp).rgb,vec3(2.14))*(1.16+.6*weather);
  relief=grain*.002;
 }else if(kind==8){
  color=pow(texture2D(panel,st).rgb,vec3(2.16))*(1.05+weather*.22);
  float ground=smoothstep(.07,.42,color.r-color.g*2.3);
  color=mix(color,color*vec3(.962,1.18,1.08)+vec3(.005,.005,.003)+vec3(.11,.081,.052)*smoothstep(.059,.17,grain+rock*.36)*.24,ground);
  relief=grain*.001;
 }else if(kind==9){
  vec2 coord=abs(vec2(p.x-12.,p.y-(p.y<10.26?5.15:16.93)));
  vec2 dims=p.y<10.26?vec2(2.65,2.218):vec2(6.046,3.655);
  vec2 grid=p.xy*24.;
  vec2 t=abs(fract(grid)-.5);
  float f=noise2(floor(grid));
  float gap=lineWidth(max(t.x,t.y),.443,.037+px*7.);
  float edge=max(coord.x-dims.x,coord.y-dims.y);
  float bands=min(abs(edge-.71),min(abs(edge-1.456),abs(edge-.175)));
  vec3 black=vec3(.036,.035,.031);
  if(bands<.049||abs(edge-.417)<.039||abs(edge-1.28)<.03)color=black;
  if(edge>.197&&edge<.411)color=mix(black,vec3(.636,.286,.077),step(.02,cos(30.*uv.x)*cos(30.*uv.y)));
  if(edge>.759&&edge<1.22){
    float t=mod(floor(uv.x*3.)+floor(uv.y*3.),2.);
    color=mix(vec3(.255,.053,.027),vec3(.041,.076,.067),t);
  }
  if(edge>1.605||edge<-.058){
    vec2 g=abs(fract(uv*1.23)-.5);
    float s=g.x+g.y;
    if(s<.163||s>.934)color=s<.102?vec3(.321,.094,.058):black;
  }
  color*=1.+.22*(f-.5)+weather*.64;
  color=mix(color,vec3(.115,.085,.071),gap*.51*loss);
  relief=-gap*.001*loss;rough=.438;
 }else if(kind==10){
  float rip=texture2D(t9,uv*vec2(.87,1.24)).r;
  n=normalize(vec3((rip-.596)*.241+.019*sin(uv.y*41.+sin(uv.x*22.)),grit*.297,1.));
  color=vec3(.059,.278,.236)*(.833+.75*grit+.4*rock);
  rough=.125;
 }else if(kind==11){
  cloth=.57;color*=.93+.42*weather+.51*grit;
 }else if(kind==13){
  vec3 s=normalize(shape);n=dot(s,n)>0.?s:-s;
  relief=.001*grain;color*=1.+.29*weather;rough=.49;
 }else if(kind==14){
  color*=.99+.86*weather+.51*rock-.26*roughness;
  relief=grain*.008+rock*.003;
 }else if(kind==1){
  color*=.985+.615*rock+.72*weather;relief=.0046*grain+.0017*rock;rough=.542;
 }else{
  color*=.94+1.02*weather+.347*rock+.367*grit;relief=grain*.003+grit*.001;
  if(kind==7)rough=.38;
  if(kind==12){color*=1.15+.63*texture2D(t9,p.xy*10.).g;relief=.0007*texture2D(t7,p.xy*11.).g;}
  if(kind==3&&a.z<.52){
   float bands=smoothstep(.24,.79,roughness)*(.57+.47*grain);
   color*=1.-.18*bands*(1.-smoothstep(1.,3.65,p.z));
  }
 }
 if(kind==3&&tint.r>tint.g*1.7&&a.z<.52){
  float plaster=texture2D(t1,uv*.63).g;
  float fine=texture2D(t9,uv*2.41).r-.57;
  float rub=smoothstep(.67,.83,plaster-.52*grain+.21*weather+.16*cavity);
  float edgeWear=(1.-smoothstep(.01,.19,abs(p.z-.072)+.055*grain))*.18+smoothstep(.43,.83,cavity)*.07;
  color=mix(color*vec3(.966,1.105,1.097),vec3(.43,.264,.155),.012+(.077+edgeWear)*rub);
  color*=clamp(1.+weather*.54+fine*.36,.68,1.26);
  relief+=.0027*fine+.0016*rub;rough=.84-.09*rub;
 }
 vec3 e=cross(dy,n),b=cross(n,dx);float det=max(abs(dot(dx,e)),.000000003);
 vec3 slope=(dFdx(relief)*e+dFdy(relief)*b)/det;
 n=normalize(n-clamp(slope,vec3(-.239),vec3(.239))*(1.-smoothstep(12.,36.,dist)));

 if(kind==10){vec3 res=color;  float fres=pow(1.-max(0.,dot(v,n)),4.);
  bool atrium=p.y<10.;
  vec2 off=p.xy-vec2(12.,atrium?5.002:16.93);
  vec3 dir=reflect(-v,n);
  vec2 tr=off+dir.xy*(atrium?4.7:4.12)/max(.02,dir.z);
  vec2 ext=atrium?vec2(1.89,1.55):vec2(6.24,3.803);
  float open=1.-smoothstep(-.07,.083,max(abs(tr.y)-ext.y,abs(tr.x)-ext.x));
  float dt=((dir.y>0.?1.:-1.)*(ext.y+.348)-off.y)/(abs(dir.y)<.02?.02:dir.y);
  float u=off.x+dir.x*dt;
  float pillar=atrium?abs(abs(u)-2.23):abs(mod(u,2.648)-1.324);
  float litcol=(1.-smoothstep(.218,.324,pillar))*step(abs(u),ext.x+.61)*step(.0,dt)*step(dt*dir.z,4.);
  vec3 wallTone=mix(vec3(.092,.031,.019),vec3(.579,.46,.28),litcol);
  vec3 refl=mix(wallTone,vec3(.44,.652,.94),open);
  vec2 rim=(atrium?vec2(1.705,1.442):vec2(2.03,1.365))-abs(off);
  float shading=smoothstep(.106,.35,min(rim.x,rim.y));
  res*=.47+grit*.68+roughness*.187;
  res=mix(res,refl,clamp(.128+.63*fres+.136*(1.-open),.05,.854))*(.56+.44*shading);
 color=res;}
`
