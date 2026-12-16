const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];


// Write your code here

let currentIndex = 0;
let autoSlideIntervalId = null;

const getElements = () => ({
  image: document.getElementById("carousel-img"),
  forwardBtn: document.getElementById("forward-btn"),
  backwardBtn: document.getElementById("backward-btn"),
  autoForwardBtn: document.getElementById("auto-forward"),
  autoBackBtn: document.getElementById("auto-backward"),
  stopBtn: document.getElementById("stop"),
});

const renderImage = () => {
  const { image } = getElements();
  if (image) {
    image.setAttribute("src", images[currentIndex]);
  }
};

const setAutoButtonsDisabled = (isDisabled) => {
  const { autoForwardBtn, autoBackBtn } = getElements();
  if (autoForwardBtn) {
    autoForwardBtn.disabled = isDisabled;
  }
  if (autoBackBtn) {
    autoBackBtn.disabled = isDisabled;
  }
};

const stopAutoSlide = () => {
  if (autoSlideIntervalId !== null) {
    clearInterval(autoSlideIntervalId);
    autoSlideIntervalId = null;
  }
  setAutoButtonsDisabled(false);
};

const moveForward = () => {
  currentIndex = (currentIndex + 1) % images.length;
  renderImage();
};

const moveBackward = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderImage();
};

const startAutoSlide = (direction) => {
  stopAutoSlide();
  setAutoButtonsDisabled(true);

  const step = direction === "backward" ? moveBackward : moveForward;
  autoSlideIntervalId = setInterval(step, 2000);
};

const initSlideshow = () => {
  const { forwardBtn, backwardBtn, autoForwardBtn, autoBackBtn, stopBtn } =
    getElements();

  renderImage();

  if (forwardBtn) {
    forwardBtn.addEventListener("click", () => {
      stopAutoSlide();
      moveForward();
    });
  }

  if (backwardBtn) {
    backwardBtn.addEventListener("click", () => {
      stopAutoSlide();
      moveBackward();
    });
  }

  if (autoForwardBtn) {
    autoForwardBtn.addEventListener("click", () => startAutoSlide("forward"));
  }

  if (autoBackBtn) {
    autoBackBtn.addEventListener("click", () => startAutoSlide("backward"));
  }

  if (stopBtn) {
    stopBtn.addEventListener("click", stopAutoSlide);
  }
};

window.addEventListener("DOMContentLoaded", initSlideshow);
