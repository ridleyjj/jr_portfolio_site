const cassette_sketch = function(p) {
  let template = new CassetteSketchTemplate(p, 'b', 'cassette', 'Plugins', 0.38, 0.17);

  p.preload = function() {
    template.preload();
  }

  p.setup = function() {
    template.setup();
  }

  p.windowResized = function() {
    template.windowResized();
  }

  p.draw = function() {
    template.draw();
  }
}

const jr_sketch_1 = new p5(cassette_sketch);