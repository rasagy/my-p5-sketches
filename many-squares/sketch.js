// Recreating this pixel composition: https://in.pinterest.com/pin/230950287133819608/

function setup() {
  createCanvas(800, 800);
  frameRate(1);
}

function draw() {
  background("#FEEFB2");
  noStroke();
  
  for(let counter2=0;  counter2<8; counter2+=1) {
    //    definition      condition   change
    for(let counter = 0;  counter<8;  counter+=1) {
      
      
      fill(random(["#ff9900","#339966","#9933ee","#222222","#FEEFB2"]));
      
      //% > Modulo: Remainder after division
      if(counter%2==0){
      //      0-8 > 0,100,200,300…
      square(counter*100,counter2*100,100);
      
      fill(0,30);
      rect(counter*100,counter2*100+80,100,20);
      } else {
             //      0-8 > 0,100,200,300…
      square(counter*100,counter2*100+20,100);
      
      fill(0,30);
      rect(counter*100,counter2*100+100,100,20);
      }
      
    }
  }
}