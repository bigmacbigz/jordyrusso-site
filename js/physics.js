// module aliases
var Engine = Matter.Engine,
  Events = Matter.Events,
  Render = Matter.Render,
  Runner = Matter.Runner,
  Body = Matter.Body,
  Bodies = Matter.Bodies,
  Composite = Matter.Composite,
  Composites = Matter.Composites,
  Vector = Matter.Vector;

// create an engine
var engine = Engine.create();

// create a renderer
var hero = document.querySelector(".home-hero");
var width = hero.clientWidth;
var height = hero.clientHeight;

var render = Render.create({
  element: hero,
  engine: engine,
  options: {
    width: width,
    height: height,
    wireframes: false,
    background: "transparent",
  },
});

initialVelA = Vector.create(0, -10);
initialVelB = Vector.create(0, 0);

// create two boxes and a ground
// var boxA = Bodies.rectangle(width * 0.5, height * 0.25, 80, 80);
// Body.setVelocity(boxA, initialVelA);
// var boxB = Bodies.rectangle(width * 0.6, height * 0.1, 80, 80);
var ground = Bodies.rectangle(width * 0.5, height - 20, width + 100, 40, {
  isStatic: true,
});

engine.gravity.scale = 0;

let scaleFact = 0.7;
let ref = [width * 0.5, height * 0.8];
let rad = 50 * scaleFact;

let xOffset = [0, 50, 69, 128, 141, 178, 219, 241, 271].map(
  (num) => num * scaleFact,
);
let yOffset = [0, -29, 21, 50, -20, 50, -14, 50, 2].map(
  (num) => num * scaleFact,
);

var cloudParts = [];

for (let i = 0; i < 9; i++) {
  cloudParts.push(Bodies.circle(ref[0] + xOffset[i], ref[1] + yOffset[i], rad));
  cloudParts[i].render.fillStyle = "#000000";
}

cloud = Body.create({
  parts: cloudParts,
});

// add all of the bodies to the world
// Composite.add(engine.world, [boxA, boxB, ground]);
Composite.add(engine.world, [cloud, ground]);

Events.on(engine, "beforeUpdate", function (event) {
  // Access timing info from the event object
  const timeScale = event.source.timing.timeScale;
  const delta = event.delta;

  // Example A: Apply a slight upward anti-gravity force every tick
  //   Body.applyForce(cloud, cloud.position, { x: 0, y: -0.0005 });
  Body.setP;

  //   // Example B: Reset position if the box falls off-screen
  //   if (cloud.position.y > 600) {
  //     Body.setPosition(cloud, { x: 400, y: 50 });
  //     Body.setVelocity(cloud, { x: 0, y: 0 });
  //   }
});

// run the renderer
Render.run(render);

// create runner
var runner = Runner.create();

// run the engine
Runner.run(runner, engine);
