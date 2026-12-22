let rnd = (l,u) => Math.random() * (u-l) + l
let scene, camera, bullet ,trees = [];
let ufos = [];
let bullets = [];
let s = 0, score;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  score = document.getElementById("score");

   window.onclick = ()=>{
    bullets.push(new Bullet());
  } 





 
  for(let i = 0; i < 20; i++){
    let x = rnd(-30,30);
    let z = rnd(-30,30);
    trees.push(new Tree(x,z));
  }

    for(let i = 0; i < 20; i++){
    let x = rnd(-30,30);
    let z = rnd(-30,30);
    ufos.push(new Ufo(x,z));
  }


  setTimeout(loop,100);
})

function loop(){

  score.setAttribute("value",`Score: ${s}`);
  /* Challenge
     Traverse the blocks and call the shrink function.  
     If dart hits a block, set the blocks shot variable to true.
     Note: Explore the Block class for an understanding of the 
     above two tasks.
  */

  
  for(let tree of trees){
    for(let bullet of bullets ){
    if(bullet && distance (tree.obj, bullet.obj)<1){
  
      tree.shrink();
    }
    }
  }

    for(let ufo of ufos){
      ufo.invade();

    for(let bullet of bullets ){
    if(bullet && distance (ufo.obj,bullet.obj)<5){
      console.log(1)
      s++
      ufo.disappear = true;
    }
    }
  }


     for(let bullet of bullets ){
    bullet.fly();
  }
   window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}