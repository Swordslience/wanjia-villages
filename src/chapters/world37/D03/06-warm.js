const draft=group('温突烟路'),jets=[]
function ondolSmoke(){
 let path=colorLine(0xe67623),matW=colorLine(0xffde83)
 for(let j=0;j<6;j++){
 let x=2.483+.636*j
 let [p]=manualTube(path,[[6.718,.257,-2.102],[6.478,.245,-2.449],[5.972,.254,-2.398],[x,.254,-2.398],[x,.273,-2.916],[x,.264,-5.917],[x,.282,-6.515],[3.098,.255,-6.56],[3.05,.443,-7.068],[3.08,2.87,-7.023]],.026,draft)
 let cone=new T.Mesh(new T.ConeGeometry(.083,.217,9),matW)
 jets.push([p,cone]);draft.add(cone)
 }
 draft.visible=false
}