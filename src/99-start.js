/* ===== The start: open the box ===== */
// a small handle for tests: set window.stepByHand before loading to stop the clock, then use step and draw
window.trainSet3d = {
  step(dt) {
    advance(dt);
    moveCamera(dt);
    marker(dt);
  },
  draw(n = 0) {
    detail();
    aimShadow();
    takePictures(n);
    paint3d();
  },
  pack,
  unpack,
  openSet,
  get trains() {
    return trains;
  }
};
start({});
