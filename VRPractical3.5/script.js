let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;
let ufos = [];
let trees = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

    for(let i =0; i < 100; i++){
    let x = rnd(-20,50);
    let y = rnd(20,40)
    let z = rnd(-20,50);
    ufo = new Ufo(x,y,z);
    ufos.push(ufo);
  }


    for(let i =0; i < 100; i++){
    let x = rnd(-20,20);
    let y = rnd(0,0);
    let z = rnd(-20,20);
    tree = new Tree(x,y,z);
    trees.push(tree);
  }






  loop();
})

function loop(){
for (let ufo of ufos){
    ufo.invade()
}
window.requestAnimationFrame(loop);
}