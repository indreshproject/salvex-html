
  var $ = jQuery.noConflict();
  jQuery(document).ready(function ($) {
  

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
  

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector('.masonry');
    if (grid) {
        new Masonry(grid, {
            itemSelector: '.masonry-item',
            columnWidth: '.masonry-item',
            percentPosition: true,
        });
    }
});

//custom popovers logic

const list = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
let activePopover = null;

list.map((el) => {
    let opts = {
        sanitize: false,
    };
    if (el.hasAttribute('data-bs-content-id')) {
        opts.content = document.getElementById(el.getAttribute('data-bs-content-id')).innerHTML;
        opts.html = true;
        opts.customClass = 'custom-popover';
    }

    const myPopover = new bootstrap.Popover(el, opts);

    // Handle opening and closing of popovers
    el.addEventListener('show.bs.popover', () => {
        // Hide the currently active popover, if any
        if (activePopover && activePopover !== myPopover) {
            activePopover.hide();
        }
        activePopover = myPopover; // Set the new active popover
    });

    el.addEventListener('hidden.bs.popover', () => {
        // Reset activePopover if this popover is hidden
        if (activePopover === myPopover) {
            activePopover = null;
        }
    });
});

// Close popover when clicking outside
document.addEventListener('click', (event) => {
    if (activePopover) {
        const isPopoverTrigger = event.target.closest('[data-bs-toggle="popover"]');
        const isPopoverContent = event.target.closest('.popover');

        if (!isPopoverTrigger && !isPopoverContent) {
            activePopover.hide();
            activePopover = null;
        }
    }
});


// Function to synchronize text input and color picker
function syncColorInputs(textInputId, colorInputId) {
const textInput = document.getElementById(textInputId);
const colorInput = document.getElementById(colorInputId);

if (textInput && colorInput) {
    // Update the color picker when the text input value changes
    textInput.addEventListener('input', () => {
        const colorValue = textInput.value;
        if (/^#[0-9A-Fa-f]{6}$/.test(colorValue)) { // Validate hex color
            colorInput.value = colorValue;
        }
    });

    // Update the text input when the color picker value changes
    colorInput.addEventListener('input', () => {
        textInput.value = colorInput.value;
    });
} else {
    // console.error(`Elements with IDs "${textInputId}" or "${colorInputId}" not found.`);
}
}

// Apply synchronization to both color pickers
syncColorInputs('textInput1', 'colorInput1');
syncColorInputs('textInput2', 'colorInput2');
