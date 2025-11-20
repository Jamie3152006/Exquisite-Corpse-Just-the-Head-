let whentoBlink = 20;
let angle = 0;
function setup() {
  createCanvas(500, 300);
  rectMode(CENTER);
  angleMode(DEGREES);
  frameRate(8);
}

function draw() {
  background(74, 107, 145);
  
  fill("white");
  circle(width/2+32, height/2+80, 174);
  fill("black");
  ellipse(width/2-50, height/2-20, 140,180);
  circle(width/2+16, height/2-25, 233);
  circle(width/2-25, height/2+30, 170);
  circle(width/2-22, height/2+80, 140);
  circle(width/2+25, height/2+80, 174);
//face base  
  noStroke();
  fill("#FFE8D9");
  circle(width/2-95, height/2+12, 50);
  rect(width/2, height/2+100, 80,100);
  fill("#D0B6A5");
  circle(width/2-95, height/2+12, 27);
  rect(width/2+12, height/2+100, 55,100);
  // fill("#AB9485");
  // ellipse(width/2, height/2+12, 145,250);
  fill("#FFE8D9");
  ellipse(width/2, height/2, 190,250);
  fill("#D0B6A5")
  ellipse(width/2+15, height/2, 154,240);
  ellipse(width/2+5, height/2+2, 154,240);
 
//nose
  push();
  stroke("#B19C8E");
  strokeWeight(3);
  translate(0,25);
  triangle(width/2, height/2, width/2-5, height/2+30, width/2+5, height/2+30);
  pop();
  
//hair
  push();
  rotate(-35);
  fill("black");
  ellipse(width/2-78, height/2+106, 90,190);
  pop();
  
  push();
  noFill();
  stroke("black");
  strokeWeight(5);
  circle(width/2+60, height/2-27, 140);
  arc(width/2-50, height/2-35, 38,20,175,350);
  fill("black");
  arc(width/2+19, height/2-70, 180,120,190,270,CHORD);
  rect(width/2+19, height/2-110, 40,40);
  pop();
  
  push();
  rotate(-25);
  translate(0,+70);
  fill("black");
  rect(width/2, height/2, 50,145);
  pop();
  
  push();
  rotate(-23);
  fill("white");
  ellipse(width/2-15, height/2+40, 23,65);
  ellipse(width/2+5, height/2+40, 15,34);
  pop();
  
   if(frameCount%whentoBlink == 0){
      //closed eyes
        push();
        noFill();
        stroke("black");
        strokeWeight(6);
        arc(width/2-50, height/2, 23,30,17,180);
        pop();
    }else{
    //open eyes
    push();
    fill("black");
    ellipse(width/2-50, height/2+5, 20, 50);
    fill("white");
    ellipse(width/2-50, height/2+5, 13, 30);
    pop();
    }
  
//halo  
    push();
  let glowColor = color(255, 100, 100);
  for (let i = 0; i < 50; i++) {
    noFill();
    let alpha = map(i, 0, 49, 30, 0);
    stroke(red(glowColor), green(glowColor), blue(glowColor), alpha);
    strokeWeight(1 + i * 0.5);
    arc(width/2+5, height/2-120, 190, 50, 0+angle, 350+angle);
    line(280,176,305,135);
    line(305,176,280,135);
   }
  
    rotate(360);
    noFill();
    stroke("red");
    strokeWeight(5);
    arc(width/2+5, height/2-120, 190, 50, 0+angle, 350+angle);
    angle+= 10;
    pop();
  
    stroke("red");
    line(280,176,305,135);
    line(305,176,280,135);
  
//mouth    
    translate(-15,0);
    stroke("black");
    strokeWeight(4);
    arc(width/2+5, height/2+75, 80,20,10,120);
}