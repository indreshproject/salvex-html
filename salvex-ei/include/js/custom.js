// ===================  Indise Tab Masonry Init ======================

document.addEventListener('DOMContentLoaded', function () {
  var masonryInstances = [];

  // Initialize Masonry for all grids
  document.querySelectorAll('.grid').forEach(function (grid) {
      var msnry = new Masonry(grid, {
          itemSelector: '.grid-item',
          percentPosition: true,
      });

      // Use imagesLoaded to wait for all images to load
      var imgLoad = imagesLoaded(grid);
      imgLoad.on('progress', function () {
          msnry.layout();
      });

      masonryInstances.push(msnry);
  });

  // Function to refresh Masonry layout for a specific target
  function refreshMasonryLayout(targetId) {
      masonryInstances.forEach(function (msnry) {
          if (msnry.element.closest(targetId) !== null) {
              msnry.layout();
          }
      });
  }

  // Tab and accordion event handling
  ['#mapTab', '#pills-tab'].forEach(function (tabId) {
      var tabElement = document.querySelector(tabId);

      if (tabElement) {
          // Add event listeners for tab links
          tabElement.querySelectorAll('.nav-link').forEach(function (tabLink) {
              tabLink.addEventListener('click', function () {
                  refreshMasonryLayout(this.getAttribute('data-bs-target'));
              });
          });

          // Refresh Masonry layout when a tab is shown
          tabElement.addEventListener('shown.bs.tab', function (event) {
              refreshMasonryLayout(event.target.getAttribute('data-bs-target'));
          });
      }
  });

  // Event listener for accordion buttons
  document.querySelectorAll('.accordion-button').forEach(function (button) {
      button.addEventListener('click', function () {
          var targetPanelId = button.getAttribute('data-bs-target');
          refreshMasonryLayout(targetPanelId);
      });
  });

  // Refresh Masonry layout on window load
  window.addEventListener('load', function () {
      masonryInstances.forEach(function (msnry) {
          msnry.layout();
      });
  });
});

// ===================  Indise Tab Masonry Init ======================






var $ = jQuery.noConflict();
jQuery(document).ready(function ($) {


  


  $(".browse-category-mob").click(function () {
    $("body").addClass("filter-open");
  });

  $(".filter-sort-btn").click(function () {
    $("body").addClass("filter-open");
  });
  $(".close-btn").click(function () {
    $("body").removeClass("filter-open");
  });


  $(function () {
    $('#tabBtnContainer .tabs').hide().eq(0).show();
    $('#tabContentContainer .tabs').hide().eq(0).show();
    $('#mediaTabs li').click(function () {
      num = $('#mediaTabs li').index(this);
      $('#tabBtnContainer .tabs').hide().eq(num).show();
      $('#tabContentContainer .tabs').hide().eq(num).show();
    });
  });

  /*==========================*/
  /* Mobile Slider */
  /*==========================*/
  if ($('.zml-slider').length > 0) {
    jQuery('.zml-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 2,
      dots: true,
      arrows: false,
      infinite: true,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            dots: false,
            arrows: false,
            infinite: true,
            centerMode: false,
          }
        }
      ]
    });
  }

  // $('.tab-content-slider').slick({

  //   responsive: [
  //     {
  //       breakpoint: 5000,
  //       settings: "unslick"
  //     },
  //     {
  //       breakpoint: 991,
  //       settings: {
  //         slidesToShow: 1,
  //         slidesToScroll: 1,
  //         arrows: false,
  //         fade: true,
  //         adaptiveHeight: true,
  //         asNavFor: '.nav-pill-mob-slider'
  //       }
  //     }
  //   ]
  // });
  // $('.nav-pill-mob-slider').slick({
  //   responsive: [
  //     {
  //       breakpoint: 5000,
  //       settings: "unslick"
  //     },
  //     {
  //       breakpoint: 991,
  //       settings: {
  //         slidesToShow: 3,
  //         slidesToScroll: 1,
  //         asNavFor: '.tab-content-slider',
  //         dots: false,
  //         centerMode: true,
  //         focusOnSelect: true,
  //         variableWidth: true,
  //       }
  //     }
  //   ]
  // });
  /*==========================*/
  /* Mobile Slider */
  /*==========================*/
  if ($('.blog-list-slider').length > 0) {
    jQuery('.blog-list-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 2,
      dots: true,
      arrows: false,
      infinite: true,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            dots: false,
            arrows: false,
            infinite: true,
            centerMode: false,
          }
        },

        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: false,
            arrows: false,
            infinite: true,
            centerMode: false,
          }
        }
      ]
    });
  }
  /*==========================*/
  /*  nav-pills-slider */
  /*==========================*/
  if ($('.nav-pills-slider').length > 0) {
    jQuery('.nav-pills-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 2,
      dots: true,
      arrows: false,
      infinite: true,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1199,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 2,
            dots: false,
            arrows: true,
            infinite: true,
            centerMode: false,
          }
        }
      ]
    });
  }

  /*==========================*/
  /* Mobile Slider */
  /*==========================*/
  if ($('.mobile-slider').length > 0) {
    jQuery('.mobile-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
      arrows: false,
      infinite: true,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 768,
          settings: {
            arrows: false,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            adaptiveHeight: false
          }
        }
      ]
    });
  }

  /*==========================*/
  /* Scroll on animate */
  /*==========================*/
  function onScrollInit(items, trigger) {
    items.each(function () {
      var osElement = $(this),
        osAnimationClass = osElement.attr('data-os-animation'),
        osAnimationDelay = osElement.attr('data-os-animation-delay');
      osElement.css({
        '-webkit-animation-delay': osAnimationDelay,
        '-moz-animation-delay': osAnimationDelay,
        'animation-delay': osAnimationDelay
      });
      var osTrigger = (trigger) ? trigger : osElement;
      osTrigger.waypoint(function () {
        osElement.addClass('animated').addClass(osAnimationClass);
      }, {
        triggerOnce: true,
        offset: '95%',
      });
      // osElement.removeClass('fadeInUp');
    });
  }
  onScrollInit($('.os-animation'));
  onScrollInit($('.staggered-animation'), $('.staggered-animation-container'));
  /*==========================*/
  /* Header fix */
  /*==========================*/
  var scroll = $(window).scrollTop();
  if (scroll >= 10) {
    $("body").addClass("fixed");
  } else {
    $("body").removeClass("fixed");
  }
});
$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll >= 10) {
    $("body").addClass("fixed");
  } else {
    $("body").removeClass("fixed");
  }
});
const animationData = {
  container: null,
  renderer: 'svg',
  loop: true,
  autoplay: true,
  // rendererSettings: {
  //   preserveAspectRatio: 'xMidYMid slice'
  // },
  path: 'include/jason/preloader.json'
};
const animationContainers = document.querySelectorAll('.preloader');
animationContainers.forEach(container => {
  animationData.container = container;
  const animationInstance = lottie.loadAnimation(animationData);
});


const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));


const showPasswordButtons = document.querySelectorAll(".show-password-btn");
showPasswordButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetInputId = button.getAttribute("data-target");
    const targetInput = document.getElementById(targetInputId);
    const eyeIcon = button.querySelector("img");
    if (targetInput.type === "password") {
      targetInput.type = "text";
      eyeIcon.src = "include/images/eye-d-off.svg";
    } else {
      targetInput.type = "password";
      eyeIcon.src = "include/images/eye-d.svg";
    }
  });
});

// For mobile: Update the displayed tab content when a select box value is changed
// (Used on the REGION DETAILS PAGE)
// Get the select box element by ID
var tabSelector = document.getElementById('tabSelector');

// Get all tab content elements with the class 'tab-pane'
var tabContents = document.querySelectorAll('.tab-pane');

// Check if the select box exists before adding the event listener
if (tabSelector) {
  // Add event listener for changes in the select box
  tabSelector.addEventListener('change', function () {
    // Get the selected tab ID from the select box value
    var selectedTabId = tabSelector.value;

    // Loop through all tab content elements
    tabContents.forEach(function (tab) {
      // Remove 'show' and 'active' classes from all tabs
      tab.classList.remove('show', 'active');

      // Add 'show' and 'active' classes to the tab that matches the selected ID
      if (tab.id === selectedTabId) {
        tab.classList.add('show', 'active');
      }
    });
  });
}




const panelSidebar = document.querySelector('.panel-sidebar');
const panelSidebarRight = document.querySelector('.panel-sidebar-right');
const openLeftPanelBtn = document.getElementById('openLeftPanel');
const openRightPanelBtn = document.getElementById('openRightPanel');

if (openLeftPanelBtn && panelSidebar) {
  openLeftPanelBtn.addEventListener('click', function () {
    panelSidebar.classList.add('open');
  });

  const leftCloseButton = panelSidebar.querySelector('.panel-close-button');
  if (leftCloseButton) {
    leftCloseButton.addEventListener('click', function () {
      panelSidebar.classList.remove('open');
    });
  }
}

if (openRightPanelBtn && panelSidebarRight) {
  openRightPanelBtn.addEventListener('click', function () {
    panelSidebarRight.classList.add('open');
  });

  const rightCloseButton = panelSidebarRight.querySelector('.panel-close-button');
  if (rightCloseButton) {
    rightCloseButton.addEventListener('click', function () {
      panelSidebarRight.classList.remove('open');
    });
  }
}



