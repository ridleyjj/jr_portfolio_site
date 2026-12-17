const cassette_sketch_c = function(p) {
  let template_c = new CassetteSketchTemplate(p, 'c', 'cassetteC', 'Interactive', 0.33, 0.17);

  p.preload = function() {
    template_c.preload();
  }

  p.setup = function() {
    template_c.setup();
  }

  p.windowResized = function() {
    template_c.windowResized();
  }

  p.draw = function() {
    template_c.draw();
  }
}

const jr_sketch_C = new p5(cassette_sketch_c);