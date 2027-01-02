// Approximate visual registration of individual outlines in the historical settlement drawing (fig. 3).
// The x,y pairs are working references on a 690×1100 study copy, not survey coordinates.
const measured=[
 [217,101,16,29,-.18],[129,212,21,36,-.727],[167,206,18,34,-.64],[193,176,20,31,-.52],[187,226,16,33,-.63],[131,262,19,34,-.55],[159,276,17,35,-.38],[208,247,19,34,-.61],[240,263,20,38,-.423],
 [236,186,19,31,-.389],[264,190,18,32,-.351],[280,229,17,29,-.334],[275,261,15,30,-.304,'oval'],[309,167,24,42,-.323,'focus'],[317,221,18,34,-.306],[354,173,22,35,-.284],[394,169,17,31,-.314],[423,183,18,30,-.41],[389,242,20,34,-.419,'special'],[478,191,23,38,-.347],[503,222,17,28,-.587],[533,243,19,36,-.592],[556,273,19,35,-.62],[463,265,20,37,-.531]]
const mapPlate=group('村址图底',plan),veilPlan=group('示意体量',plan),lots=group('房址轮廓',plan)
const mapClay=mat(0xddc59c),turquoise=mat(0x347471),mapDark=mat(0x684f38)
function diagram(){
 layer(mapPlate,()=>{
 soft(mapClay,0,-.201,0,33.829,.388,21.814)
 sheet(turquoise,88,2,(u,v)=>{let x=32*u-16.0;return [x,.026,8.35+.617*sin(.581*x)+.41*cos(x*1.123)+v*1.217,u,v]},-1)
 // Historic drawing orientation, N angled toward the right.
 rod(mapDark,-14.923,.052,-7.071,-12.791,.052,-7.634,.058)
 rod(mapDark,-13.37,.052,-7.736,-12.791,.052,-7.634,.063)
 rod(mapDark,-13.25,.052,-7.262,-12.791,.052,-7.634,.063)
 })
 for(let [x,z,w,d,a,k] of measured){
 let X=(x-336)*.065,Z=(z-225)*.065,W=w*.065,D=d*.065,focus=k==='focus',oval=k==='oval',special=k==='special',g=group('房址 '+planHouses.length,veilPlan)
 planHouses.push(g)
 place(X,0,Z,a,()=>{
 layer(lots,()=>{
 if(oval){put('cyl',mapDark,0,.053,0,W,.091,D);put('cyl',mapClay,0,.113,0,W-.13,.044,D-.14);return}
 let m=focus?copper:special?turquoise:mapDark
 box(focus?guideGold:straw,0,.026,0,W,.051,D)
 for(let s of sides){
 if(special&&s===1)continue
 box(m,W*.5*s,.071,0,.044,.067,D)}
 box(m,0,.071,-D*.5,W,.072,.052)
 for(let s of sides)box(m,W*.312*s,.072,D/2,W*.376,.066,.044)
 if(!special)for(let s of sides)box(m,W*.312*s,.068,D*.111,W*.376,.076,.044)
 if(!special)box(focus?guideGold:twine,0,.037,D*.643,W,.044,D*.254)
 })
 layer(g,()=>{
 if(oval){put('cyl',log,0,.27,0,W,.398,D);return}
 let m=focus?guideGold:special?turquoise:smoked
 box(m,0,.346,0,W,.557,D)
 for(let s of sides)box(focus?guideGold:stems,W*.253*s,.838,0,W*.728,.091,D+.117,0,0,-.754*s)
 })
 })
 }
}
function neighbor(x,z,yaw,r){
 place(x,.008,z,yaw,()=>{
 let W=2.411*r,D=4.023*r,H=2.652*r
 for(let s of sides){
 for(let j=0;j<21;j++)stake(bark,s*W,0,D*(j/10-1),H,.421*r,s*W,D*(j/10-1),1.29)
 for(let j=-6;j<=6;j++){
 if(abs(j)<2&&s>0)continue
 stake(log,j*.375*r,0,D*s,H+(6-abs(j))*.462*r,.399*r,j*.375*r,D*s,1.01)}
 box(log,s*W,.477*H,0,.176,H,D*2)
 box(bark,0,H*.513,D*s,W*2,H,.193)
 box(roofColor,W*.573*s,1.438*H,0,4.275*r,.239,D*2+.821,0,0,-s*.849)
 for(let j=0;j<8;j++){let t=(j/7-.5)*D*2.04
 rod(wood,s*.53*r,1.751*H,t,-s*.23*r,2.091*H,t,.078)}
 }
 box(ink,0,.945,D+.074,1.232,1.932,.057)
 })
}
function shoreline(){
 field('leafy_grass',123,18,.87,0xb8ae72)
 woods(22,53,false,(x,z)=>z<10)
 for(let a of [[-10.993,-2.951,-.156,.941],[10.811,.913,.142,.827],[-5.314,-14.113,-.031,.752],[6.681,-13.194,.214,.955],[-20.94,-5.133,-.321,.792],[20.315,-5.53,.322,.88]])neighbor(...a)
 for(let i=0;i<8;i++){let x=between(-23,23);tree(x,-18.1,between(6.93,11.863),false)}
 for(let x of [-12.881,13.984])tree(x,7.452,10.223,false)
 const water=mat(0x315957,{roughness:.228,metalness:.23})
 lake=sheet(water,222,78,(u,v)=>{let x=(u-.5)*97,z=13.842+sin(x*.393)*.866+cos(1.933*x)*.177+v*31;return [x,.006+.012*cos(z*8.246+x*.513),z,u,v,.972+.074*cos(v*235+13*x)]},-1)
 lake.castShadow=false
 for(let i=0;i<150;i++){
 let x=between(-28,28),z=14.036+sin(x*.393)*.866+between(-.973,.556)
 if(abs(x)<1.419)continue
 natural('reed_clump',0,x,-.104,z,between(.47,1.396)*(.48+.42*Math.min(1,abs(x)/8)),0xa3c555,1.378)
 if(i%2===0)natural('M01',2,x,-.056,z-.741,between(1.12,2.73),0xd0d475,1.44)
 }
 for(let i=0;i<246;i++){
 let a=rand()*tau,r=between(5.822,13.134),x=sin(a)*r,z=cos(a)*r
 if(abs(x)<2.619&&z>0||abs(x)<3.42&&abs(z)<5.476)continue
 natural('M01',1+i%2,x,-.049,z,between(1.15,2.41),0xd2df76,1.23)
 if(i%12===0)natural('M23',0,x,-.171,z,.482,0xbcbc97)
 }
 for(let i=0;i<420;i++){
 let x=between(-39,39),z=between(14.996,38.523)
 if(rand()<.31)rod(lakeFlash,x,.039,z,x+rand()*.783,.039,z+.019,.021)}
 chips(0,.027,8.317,5.769,2.728,112)
}
const lakeFlash=mat(0x829991)
function build(){
 structure()
 layer(reedRoof,skinRoof);layer(stove,hearths);layer(fittings,life)
 layer(outside,shoreline)
 layer(stageFloor,()=>{patch(.193,.741,5.617,8.99,.981,.027)})
 layer(staff,()=>{
 for(let s of sides){
 let x=3.09*s
 rod(greenLine,x,3.68,-5.02,x,3.68,4.654,.055)
 for(let z of [-5.02,4.654]){rod(greenLine,x,.33,z,x,3.68,z,.055);rod(greenLine,x,3.68,z,0,7.752,z,.064)}
 for(let z of [-4.618,-2.817,-1.018,.772,2.588,4.386])rod(greenLine,s*2.837,.331,z,s*2.837,3.663,z,.043)
 }
 rod(greenLine,0,7.761,-5.026,0,7.761,4.654,.067)
 })
 diagram();plan.visible=staff.visible=low.visible=false
 localLight(.133,2.064,2.363,15.899,6.885,7.028)
 localLight(1.647,1.164,3.453,8.547,4.449,1.917)
 localLight(1.652,1.866,-1.872,18.35,7.727,9.586)
 localLight(-1.611,2.071,-3.293,4.13,5.708,3.943)
}

