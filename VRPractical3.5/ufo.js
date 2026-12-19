class Ufo{
constructor(x,z){
    this.obj = document.createElement("a-entity");
    this.disappear = false;
    this.d = 1;
    this.ds = -0.01;

    let shipbody = document.createElement("a-cylinder");
    shipbody.setAttribute("position","0,4,0");
    shipbody.setAttribute("segments-radial","8");
    shipbody.setAttribute("radius","4");
    shipbody.setAttribute("height","0.1");
    shipbody.setAttribute("color","red");
    this.obj.append( shipbody )


    let shiphead = document.createElement("a-sphere");
    shiphead.setAttribute("position","0,4,0");
    shiphead.setAttribute("radius","2");
    shiphead.setAttribute("theta-length","90");
    shiphead.setAttribute("theta-start","0");
    shiphead.setAttribute("side","double");
    this.obj.append( shiphead )

    this.obj.setAttribute("position",{x:x,y:15,z:z});
    scene.append( this.obj );




}

invade(){
    if( this.disappear && this.d > 0){
      this.d += this.ds;
      this.obj.setAttribute("opacity",{x:this.d,y:this.d,z:this.d});
        }
    }
}