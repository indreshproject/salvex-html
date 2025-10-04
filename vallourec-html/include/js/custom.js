document.querySelectorAll(".eye-icon").forEach((icon) => {
  icon.addEventListener("click", function () {
      const passwordInput = this.previousElementSibling;

      if (passwordInput.type === "password") {
          passwordInput.type = "text";
          this.classList.add("show");
      } else {
          passwordInput.type = "password";
          this.classList.remove("show");
      }
  });
});

$(".__detailToggle").click(function () {
  var headerHeight = $("header").outerHeight() + 166;
  if (!$(this).hasClass("active")) {
      $(".__detail-container").slideUp();
      var curJob = $(this).attr("href");
      $(curJob).slideDown(function () {
          $("html, body").animate(
              {
                  scrollTop: $(this).offset().top - headerHeight,
              },
              200
          );
      });
      $(".__detailToggle").removeClass("active");
      $(this).addClass("active");
  } else {
      $(this).removeClass("active");
      $(".__detail-container").slideUp();
  }

  return false;
});
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl);
});

// custom bootstrap 5 popover
const list = [].slice.call(document.querySelectorAll('[data-bs-toggle="uploadImagepopover"]'));

list.map((el) => {
  let opts = {
      sanitize: false,
  };

  if (el.hasAttribute("data-bs-content-id")) {
      opts.content = document.getElementById(el.getAttribute("data-bs-content-id")).innerHTML;

      opts.html = true;
  }

  var myPopover = new bootstrap.Popover(el, opts);

  const overlay = document.querySelector(".popover-overlay");

  overlay.addEventListener("click", function () {
      this.classList.remove("open");

      myPopover.hide();
  });
});

const elements1 = document.querySelectorAll(".imageCard-icon-item");

for (var i = 0; i < elements1.length; i++) {
  elements1[i].addEventListener("click", () => {
      var ele = document.getElementsByClassName("popover-overlay")[0].classList.toggle("open");

      if (ele) {
          document.getElementsByClassName("popover-overlay")[0].classList.add("open");
      } else {
          document.getElementsByClassName("popover-overlay")[0].classList.add("open");
      }
  });
}

const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="customTooltip"]');
const popoverList = [...popoverTriggerList].map((popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl));

// Custom Drodpdown Hide/Show.
var divs = ["dropDownCategories", "dropDownRegions"];
var visibleDivId = null;

function toggleVisibility(divId) {
  if (visibleDivId === divId) {
      visibleDivId = null;
  } else {
      visibleDivId = divId;
  }
  hideNonVisibleDivs();
}

function hideNonVisibleDivs() {
  var i, divId, div;
  for (i = 0; i < divs.length; i++) {
      divId = divs[i];
      div = document.getElementById(divId);

      if (visibleDivId === divId) {
          div.classList.toggle("show");
      } else {
          div.classList.remove("show");
      }
  }
}

document.querySelector(".search-box-icon").addEventListener("click", function () {
  document.body.classList.toggle("search-box-open");
});

// ====================================================
// ============== Product Listing Slider ==============
// ====================================================
var swiper = new Swiper(".product-listing-slider", {
  slidesPerView: "auto",
  spaceBetween: 20,
  navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
  },
  breakpoints: {
      1200: {
          slidesPerView: 4,
          spaceBetween: 30,
      },
      1441: {
          slidesPerView: 6,
      },
  },
});

jQuery(document).ready(function ($) {
  /**********************************************************************************/
  /********* ADD CLASS TO BODY WHEN NAVIGATION TOGGLE (BELOW 1200px) START **********/
  /**********************************************************************************/

  $(".navbar").on("shown.bs.collapse", function () {
      $("body").addClass("nav-open");
  });
  $(".navbar").on("hidden.bs.collapse", function () {
      $("body").removeClass("nav-open");
  });
  /**********************************************************************************/
  /********* ADD CLASS TO BODY WHEN NAVIGATION TOGGLE (BELOW 1200px) END ************/
  /**********************************************************************************/

  /**********************************************************************************/
  /************************** DARK/LIGHT MODE SWITCH START **************************/
  /**********************************************************************************/
  const bodyParent = document.querySelector("body");
  const button = document.querySelector(".theme-toggler");
  function toggleDark() {
      if (bodyParent.classList.contains("dark-theme")) {
          bodyParent.classList.remove("dark-theme");
          localStorage.setItem("theme", "light");
      } else {
          bodyParent.classList.add("dark-theme");
          localStorage.setItem("theme", "dark");
      }
  }
  if (localStorage.getItem("theme") === "dark") {
      bodyParent.classList.add("dark-theme");
  }
  document.querySelector(".theme-toggler").addEventListener("click", toggleDark);
  /**********************************************************************************/
  /*************************** DARK/LIGHT MODE SWITCH END ***************************/
  /**********************************************************************************/

  /**********************************************************************************/
  /********************* SWIPER JS SCRIPT FOR ALL SLIDERS START *********************/
  /**********************************************************************************/

  /************ Simple Slider ************/
  if (document.querySelector(".simple-slider")) {
      var simpleSlider = new Swiper(".simple-slider", {
          slidesPerView: "auto",
          centeredSlides: false,
          spaceBetween: 80,
          loop: false,
          slideToClickedSlide: true,
          keyboard: {
              enabled: true,
          },
          breakpoints: {
              320: {
                  spaceBetween: 10,
                  centeredSlides: false,
              },
              768: {
                  spaceBetween: 80,
                  centeredSlides: true,
              },
          },
      });
  }

  /************ Slider for mobile view only ************/
  if (document.querySelector(".mobile-slider")) {
      var init = false;
      var swiperMob;
      function mobSlider() {
          if (window.innerWidth <= 767) {
              if (!init) {
                  init = true;
                  swiper = new Swiper(".mobile-slider", {
                      slidesPerView: "auto",
                      centeredSlides: false,
                      spaceBetween: 40,
                      loop: false,
                  });
              }
          } else if (init) {
              swiperMob.destroy();
              init = false;
          }
      }
      mobSlider();
      window.addEventListener("resize", mobSlider);
  }

  /**********************************************************************************/
  /********************* SWIPER JS SCRIPT FOR ALL SLIDERS END ***********************/
  /**********************************************************************************/
});

/**********************************************************************************/
/********************** HEADER FIX CLASS TOGGLE ON SCROLL START *******************/
/**********************************************************************************/

var scroll = $(window).scrollTop();
if (scroll >= 40) {
  $("body").addClass("fixed");
} else {
  $("body").removeClass("fixed");
}

$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll >= 40) {
      $("body").addClass("fixed");
  } else {
      $("body").removeClass("fixed");
  }
});

/**********************************************************************************/
/********************** HEADER FIX CLASS TOGGLE ON SCROLL END *********************/
/**********************************************************************************/
