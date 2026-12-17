const cassette_sketch_b = function(p) {
  let template_b = new CassetteSketchTemplate(p, 'a', 'cassetteB', 'Games', 0.4, 0.17);

  p.preload = function() {
    template_b.preload();
  }

  p.setup = function() {
    template_b.setup();
  }

  p.windowResized = function() {
    template_b.windowResized();
  }

  p.draw = function() {
    template_b.draw();
  }
}

const jr_sketch_B = new p5(cassette_sketch_b);