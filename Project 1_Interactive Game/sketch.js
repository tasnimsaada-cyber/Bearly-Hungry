//Images 
let DefaultBear;
let HappyBear;
//let AngryBear;
let SourBear;
let SpicyBear;
let MildFish;
let SourFish;
let SpicyFish;
let SickBear;

//Scaling Factor (for resize function)
  //let bearScale = 0.75;
  //let fishScale = 0.3;


let bearScale = 0.75;  // 55% of window width
let fishScale = 0.12;  // 12% of window width


let BearExpression;
let CursorImg;


let PressCount = 0; // count total # of fish presses
let TriggerSickBear = false;  // is sick bear expression currently showing? 
let reset = -1;  //No reset scheduled 

// has a button been pressed?
let ClickedAnyButton = false;

//Object (Position images on canvas)

let layout = {
leftX: 0,
centerX: 0,
rightX: 0,
bearY: 0,
bottomY: 0,

update() {
this.leftX   = width / 3;         // 1/3 across x-axis
this.centerX = width / 2;         // center of canvas
this.rightX  = (2 * width) / 3;   // 2/3 across x-axis
this.bearY   = height / 2.5;      // bear a little bit above center
this.bottomY = (5 * height) / 6;  // bottom area where fish buttons live
}

};



function preload(){
DefaultBear = loadImage('DefaultBear.png');
HappyBear = loadImage('HappyBear.png');
//AngryBear = loadImage('AngryBear.png');
SourBear = loadImage('SourBear.png');
SpicyBear = loadImage('SpicyBear.png');
MildFish = loadImage('MildFish.png');
SourFish = loadImage('SourFish.png');
SpicyFish = loadImage('SpicyFish.png');
SickBear = loadImage('SickBear.png');
CursorImg = loadImage('BearPaw.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight - 100); //leave space for the game instructions...possibly change 
  imageMode(CENTER);
  
  BearExpression = DefaultBear;
  
  noCursor();

  layout.update();

// Scale the bear images to 0.75 of their original size

  // DefaultBear.resize(DefaultBear.width * bearScale, DefaultBear.height * bearScale);
  // HappyBear.resize(HappyBear.width * bearScale, HappyBear.height * bearScale);
  // SourBear.resize(SourBear.width * bearScale, SourBear.height * bearScale);
  // SpicyBear.resize(SpicyBear.width * bearScale, SpicyBear.height * bearScale);
  // SickBear.resize(SickBear.width * bearScale, SickBear.height * bearScale);

  // // Scale the fish images/buttons to one third of their original size
  
  // MildFish.resize(MildFish.width * fishScale, MildFish.height * fishScale);
  // SourFish.resize(SourFish.width * fishScale, SourFish.height * fishScale);
  // SpicyFish.resize(SpicyFish.width * fishScale, SpicyFish.height * fishScale);

}

function draw() {
background("white");

layout.update();

let bearH = height * bearScale;
let bearW = bearH  * (BearExpression.width / BearExpression.height); //keep aspect ratio

let fishW = width  * fishScale;
let fishH = fishW  * (MildFish.width / MildFish.height);             //keep aspect ratio


//bear on screen 
image (BearExpression, width/2, layout.bearY, bearW, bearH);


//fish buttons
//image (MildFish, 600, 955);
//image (SourFish, 950, 945);
//image (SpicyFish, 1300, 945);

//Mild Fish (on Screen Left) Transparency on Hover
if (
    (mouseX >= layout.leftX   - fishW / 2)  &&
    (mouseX <= layout.leftX   + fishW / 2)  &&
    (mouseY >= layout.bottomY - fishH / 2) &&
    (mouseY <= layout.bottomY + fishH / 2)  )
  {
    tint(255, 180); // lighter opacity on hover
  } else {
    tint(255, 255);
  }
  image(MildFish, layout.leftX, layout.bottomY, fishW, fishH);

  // Sour Fish (Center Screen) Transparency on Hover
  if (
    (mouseX >= layout.centerX - fishW / 2)  &&
    (mouseX <= layout.centerX + fishW / 2)  &&
    (mouseY >= layout.bottomY - fishH / 2) &&
    (mouseY <= layout.bottomY + fishH / 2)
  ) {
    tint(255, 180);
  } else {
    tint(255, 255);
  }
  image(SourFish, layout.centerX, layout.bottomY, fishW, fishH);

  // Spicy Fish (Right Screen) Transparency on Hover
  
  if (
    (mouseX >= layout.rightX  - fishW / 2)  &&
    (mouseX <= layout.rightX  + fishW / 2)  &&
    (mouseY >= layout.bottomY - fishH / 2)  &&
    (mouseY <= layout.bottomY + fishH / 2)
  ) {
    tint(255, 180);

  } else {
    tint(255, 255);
  }
  image(SpicyFish, layout.rightX, layout.bottomY, fishW, fishH);

noTint();


if (TriggerSickBear && millis() >= reset){
  BearExpression = DefaultBear;  //change image back to default
  PressCount = 0;                // start counting clicks from zero again 
  TriggerSickBear = false;       // keep the standard buttons/expressions operating    
  reset = -1;                   // clear the running timer (no reset scheduled)
}

//Bear Paw Cursor
image(CursorImg, mouseX, mouseY, width * 0.05, height * 0.15);
}


function mousePressed() {

  let ClickedAnyButton = false;

let fishW = width * 0.15;
let fishH = height * 0.15;

  //Default to Happy Bear Expression 
if ( (mouseX >= layout.leftX    - fishW /2 )   && 
     ( mouseX <= layout.leftX   + fishW /2 )   &&
     ( mouseY >= layout.bottomY - fishH /2 )   && 
     ( mouseY <= layout.bottomY + fishH /2 )  )
    {
    BearExpression = HappyBear;
    ClickedAnyButton = true;
  }

//Sour Fish to Sour Bear Expression
if ( (mouseX >= layout.centerX - fishW /2 ) && 
     (mouseX <= layout.centerX + fishW /2 ) &&
     (mouseY >= layout.bottomY - fishH /2)  && 
     (mouseY <= layout.bottomY + fishH /2) ) 
    {
    BearExpression = SourBear;
     ClickedAnyButton = true;
  }

  //Spicy Fish to Spicy Bear Expression
if ((mouseX >= layout.rightX  - fishW /2)  && 
    (mouseX <= layout.rightX  + fishW /2)  &&
    (mouseY >= layout.bottomY - fishH /2)  && 
    (mouseY <= layout.bottomY + fishH /2) )
    {
    BearExpression = SpicyBear;
     ClickedAnyButton = true;
  }


if (ClickedAnyButton && !TriggerSickBear){
  PressCount++

  if (PressCount > 5){
  BearExpression = SickBear;
  TriggerSickBear = true;    //SickBear is activated
  reset = millis() + 5000;  // start 5 second timer
  }
  
}
}

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);
  layout.update(); // recalculate the positions after resizing


}
