
document.addEventListener("DOMContentLoaded", () => {
  const html = document.querySelector("html"),
    preloader = document.querySelector(".preloader");

  const hidePreloader = () => {
    html.classList.remove("hide");
    preloader.classList.remove("hide");
    setTimeout(function () {
      preloader.classList.add("hide");
      html.classList.add("hide");
    }, 200);
  };

  hidePreloader();


  let counter = 0;

  const wheelBtn = document.getElementById("wheel-btn");
  const gameBtn = document.getElementById("game-btn");
  const wheelSpinner = document.getElementById("wheel-spinner");
  const overlay = document.getElementById("overlay");
  const popupTryAgain = document.getElementById("popup-first");

  const btnClick = () => {
    if (counter == 0) {
      wheelBtn.disabled = true;
      gameBtn.disabled = true;
      wheelSpinner.classList.remove("wheel__spinner_moving");
      wheelSpinner.classList.add("wheel__spinner_win_1");
      counter++;
      setTimeout(function () {
        overlay.classList.add("overlay_show");
        popupTryAgain.classList.add("popup_show");
        localStorage.spin_true = "spin_1";
      }, 3500);
    }
  };

  wheelBtn.addEventListener("click", () => {
    btnClick();
  });

  gameBtn.addEventListener("click", () => {
    btnClick();
  });

  switch (localStorage.spin_true) {
    case "spin_1": {
      wheelBtn.disabled = true;
      gameBtn.disabled = true;
      wheelSpinner.classList.remove("wheel__spinner_moving");
      wheelSpinner.style.transform = "rotate(812deg)";
      overlay.classList.add("overlay_show");
      popupTryAgain.classList.add("popup_show");
      counter = 1;
      break;
    }
    default:
      break;
  }

  const fireworksContainer = document.querySelector("#fireworks");
  const fireworks = new Fireworks(fireworksContainer, {
    autoresize: true,
    opacity: 0.2,
    acceleration: 1.05,
    friction: 1,
    gravity: 1.5,
    particles: 60,
    traceLength: 3,
    traceSpeed: 10,
    explosion: 5,
    intensity: 40,
    flickering: 50,
    lineStyle: "round",
    traceSpeed: 56,
    hue: {
      min: 0,
      max: 360,
    },
    delay: {
      min: 30,
      max: 60,
    },
    rocketsPoint: {
      min: 50,
      max: 50,
    },
    lineWidth: {
      explosion: {
        min: 1,
        max: 3,
      },
      trace: {
        min: 1,
        max: 2,
      },
    },
    brightness: {
      min: 50,
      max: 80,
    },
    decay: {
      min: 0.015,
      max: 0.03,
    },
    mouse: {
      click: false,
      move: false,
      max: 1,
    },
  });
  fireworks.start();

  parallaxInit();
});

function parallaxInit() {
  var $body = $(".page");
  $body.mousemove(function (e) {
    $(".parallax_img").css({
      transform: "translate(-" + e.pageX / 40 + "px, -" + e.pageY / 40 + "px)",
    });
    $(".parallax_img_second").css({
      transform: "translate(-" + e.pageY / 15 + "px, -" + e.pageY / 15 + "px)",
    });
  });
}
