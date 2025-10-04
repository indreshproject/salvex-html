

// custom bootstrap 5 popover
const list = [].slice.call(document.querySelectorAll('[data-bs-toggle="uploadImagepopover"]'))

list.map((el) => {

    let opts = {

        sanitize: false,

    }

    if (el.hasAttribute('data-bs-content-id')) {

        opts.content = document.getElementById(el.getAttribute('data-bs-content-id')).innerHTML;

        opts.html = true;

    }

    var myPopover = new bootstrap.Popover(el, opts);

    const overlay = document.querySelector(".popover-overlay");

    overlay.addEventListener("click", function() {

        this.classList.remove("open");

        myPopover.hide();

    });

})

const elements1 = document.querySelectorAll('.imageCard-icon-item');

for (var i = 0; i < elements1.length; i++) {

    elements1[i].addEventListener('click', () => {

        var ele = document.getElementsByClassName('popover-overlay')[0].classList.toggle("open");
        
        if (ele) {
            document.getElementsByClassName('popover-overlay')[0].classList.add("open");

        } else {
            document.getElementsByClassName('popover-overlay')[0].classList.add("open");
        }

    });
}


const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="customTooltip"]');
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));



function showPwd(id, el) {
    let x = document.getElementById(id);
    if (x.type === "password") {
        x.type = "text";
        el.src = "include/images/eye-off.svg";
    } else {
        x.type = "password";
        el.src = "include/images/eye.svg";
    }
}

var $ = jQuery.noConflict();

jQuery(document).ready(function($){


    $('.detailToggle').click(function(){

        var headerHeight = $('header').outerHeight() + 166;
          if(!$(this).hasClass('active')){
           
        $('.detail-container').slideUp();
          var curJob = $(this).attr('href');
          $(curJob).slideDown(function() {
              $('html, body').animate({
                scrollTop: $(this).offset().top - headerHeight
              }, 200)
            });
          $('.detailToggle').removeClass('active');
           $(this).addClass('active');
        
          }
        
          else{
         $(this).removeClass('active');
        $('.detail-container').slideUp();
          }
        
         
          return false;
      })


              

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


$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 10) {
        $("body").addClass("fixed");
    } else {
        $("body").removeClass("fixed");
    }
});



jQuery(document).ready(function($) {
if ($('.add-gallery-slider').length > 0) {
    $('.add-gallery-slider').slick({
        autoplay: false,
        dots: true,
        customPaging: function(slider, i) {
        var thumb = $(slider.$slides[i]).data('thumb');
        return '<a><img width="80" height="80" src="' + thumb + '"></a>';
        },  
        adaptiveHeight: true, 
    });
}
$('.modal').on('shown.bs.modal', function (e) {
    $('.add-gallery-slider').slick('setPosition');
});
});


// Toggle Dasboard SideNav
function toggleNavMenu() {
    var element = document.getElementsByTagName("body")[0];
    element.classList.toggle('open-menu');
    element.classList.toggle('overflow-hidden');
    var val = document.getElementsByClassName("menu-dropdown");
    var i;
    for (j = 0; j < val.length; j++) {
        val[j].classList.toggle('dropdown-menu');
    }
    var elts = document.getElementsByClassName("side-nav-accordion-header");
    for (var e = 0; e < elts.length; e++) {
        var elt = elts[e];
        // console.log(elt);
        if (elt.hasAttribute('data-bs-toggle')) {
            elt.removeAttribute("data-bs-toggle");
            elt.removeAttribute("aria-expanded");
            // console.log(true);
        } else {
            // console.log(false);
            elt.setAttribute("data-bs-toggle", "dropdown");
            elt.setAttribute("aria-expanded", "false");
        }
    }
    
    var el = document.getElementsByClassName("side-nav-accordion-button");
    for (var f = 0; f < el.length; f++) {
        var elit = el[f];
        // console.log(elit);
        if (elit.hasAttribute('data-bs-toggle')) {
            elit.removeAttribute("data-bs-toggle");
            //   elit.parentElement.classList.remove("show");
        } else {
            elit.setAttribute("data-bs-toggle", "collapse");
            //   elit.parentElement.classList.add("show");
        }
    }
    
    }