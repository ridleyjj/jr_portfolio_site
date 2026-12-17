class CassetteSketchTemplate {
  pagePadding = 15;
  canvasHeight = 150;
  canvasElement;
  handwritingFont = "Caveat-VariableFont_wght";
  boldFont = "BowlbyOneSC-Regular";
  bg = { r: 76, g: 159, b: 231 };
  p;
  scrollManager;
  cassette;
  initialised = false;
  schemeKey;
  elementName;
  text;
  textOffset;
  textSize;
  containerName;
  containerElement;

  constructor(pRef, schemeKey, elementName, text, textOffset = 0.45, textSize = 0.15) {
    this.p = pRef;
    this.schemeKey = schemeKey;
    this.elementName = elementName;
    this.text = text;
    this.textOffset = textOffset;
    this.textSize = textSize;
    this.containerName = elementName + "-container";
  }

  preload() {
    this.p.loadFont("cassette/fonts/" + this.boldFont + ".ttf");
    this.p.loadFont("cassette/fonts/" + this.handwritingFont + ".ttf");
  }

  setup() {
    this.canvasElement = document.getElementById(this.elementName)
    this.containerElement = document.getElementById(this.containerName);

    this.p.createCanvas(this.calcNewWidth(), this.canvasHeight, "P2D", this.canvasElement);

    this.scrollManager = new JrScrollManager(this.p);
    this.cassette = new Cassette(this.p, this.bg, this.schemeKey, this.text, this.textOffset, this.textSize);

    this.initialised = true;
  }

  windowResized() {
    this.p.resizeCanvas(this.calcNewWidth(), this.canvasHeight);
    this.cassette.setCassettePosition(this.p.width / 2, this.p.height / 2);
    this.p.clear();
  }

  draw() {
    if (!this.initialised) return;

    // this.scrollManager.tick();

    let hasFocus = this.containerElement.matches(':focus');
    this.cassette.setIsMouseOver(hasFocus);

    this.p.fill(this.bg.r, this.bg.g, this.bg.b);
    // this.cassette.draw(this.scrollManager.a);
    this.cassette.draw();
  }

  calcNewWidth() {
    let newWidth = (window.innerWidth - (2 * this.pagePadding)) / 3.0;
    if (newWidth < 125 * 1.6) {
        newWidth = 125 * 2;
    }
    return newWidth;
  }
}