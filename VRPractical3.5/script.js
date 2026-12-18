let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;
let camera = [];
let ufos = [];
let trees = [];
let bullet = [];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  camera = document.querySelector("a-camera");

    for(let i =0; i < 100; i++){
    let x = rnd(-20,50);
    let y = rnd(20,40)
    let z = rnd(-20,50);
    ufo = new Ufo(x,y,z);
    ufos.push(ufo);
  }

    window.onclick = ()=>{
     bullet= new Bullet();
  } 
  for(let i = 0; i < 20; i++){
    let x = rnd(-10,10);
    let y = rnd (0,0);
    let z = rnd(-10,10);
    trees.push(new Tree(x,y,z));
  }
  setTimeout(loop,100);


  loop();
})

function loop(){
for (let ufo of ufos){
    ufo.invade()  
}


  for(let tree of trees){
    if(bullet && distance (tree.obj,bullet.obj)<1){
      tree.shrink();


    }
window.requestAnimationFrame(loop);
}
}