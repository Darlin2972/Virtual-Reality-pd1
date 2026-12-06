class Ufo{
constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.move = false;

    this.obj = document.createElement("a-entity");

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



    this.obj.setAttribute("interact","");
    this.obj.setAttribute("position",{x:x, y:y, z:z});


    
     this.obj.addEventListener("click",()=>{
     this.move = true;
     this.obj.setattribute("opacity",0)
     })

    scene.append( this.obj )


}

invade(){
    if(this.move)
    this.y -= this.dy;
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z})
 
}
}