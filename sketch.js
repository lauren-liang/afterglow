let open, closed;

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  image(open, width/2, height/2);
  
}

function preload() {
  open = loadImage("https://cdn.glitch.global/1cf0c507-8c4e-4e99-b01a-1fee65167040/doorO.png?v=1679455030589");
  closed = loadImage("https://cdn.glitch.global/1cf0c507-8c4e-4e99-b01a-1fee65167040/doorC.png?v=1679455025926");
}


function mouseClicked() {
  image(closed, width/2, height/2);
}

