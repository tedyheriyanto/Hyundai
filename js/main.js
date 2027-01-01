(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner(0);

  // Initiate the wowjs
  new WOW().init();

  // Sticky Navbar
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $(".sticky-top").addClass("shadow-sm ").css("opacity", "0.9");
    } else {
      $(".sticky-top").removeClass("shadow-sm").css("opacity", "1");
    }
  });

  $(".btn-outline-light").hover(
    function () {
      $(this).find(".fa-arrow-right").addClass("fa-beat");
    },
    function () {
      $(this).find(".fa-arrow-right").removeClass("fa-beat");
    }
  );

  // Car Categories
  $(".categories-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1000,
    dots: false,
    loop: true,

    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 1,
      },
      768: {
        items: 1,
      },
      992: {
        items: 2,
      },
      1200: {
        items: 3,
      },
    },
  });

  // testimonial carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    center: false,
    dots: true,
    loop: true,
    margin: 25,
    nav: false,
    navText: [
      '<i class="fa fa-angle-right"></i>',
      '<i class="fa fa-angle-left"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 1,
      },
      768: {
        items: 1,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 3,
      },
    },
  });

  // Facts counter
  $('[data-toggle="counter-up"]').counterUp({
    delay: 5,
    time: 2000,
  });

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").scrollTop(0);
    return false;
  });

  // Video Popup - only initialize if Magnific Popup is loaded
  if ($.fn.magnificPopup) {
    $(".video-popup").magnificPopup({
      type: "iframe",
    });
  }

  $(".bg-informasi").each(function () {
    var bg = $(this).data("setbg");
    $(this).css(
      "background-image",
      'linear-gradient(rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.8)), url("' +
        bg +
        '")'
    );
  });

  // Set background images
  $(".set-bg").each(function () {
    var bg = $(this).data("setbg");
    $(this).css("background-image", 'url("' + bg + '")');
  });

  // Set image src when modal is shown
  $("#galleryModal").on("show.bs.modal", function (event) {
    var button = $(event.relatedTarget);
    var imageSrc = button.data("image");
    var modal = $(this);
    modal
      .find("#modalImage")
      .attr("src", imageSrc)
      .data("scale", 1)
      .css("transform", "scale(1)");
  });

  // Click to zoom functionality
  $(document).on("click", "#modalImage", function (e) {
    var $image = $(this);
    var currentScale = $image.data("scale") || 1;
    var newScale = currentScale < 2 ? 2 : 1; // Toggle between normal and 2x zoom

    if (newScale > 1) {
      // Calculate click position relative to image
      var rect = $image[0].getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var xPercent = (x / rect.width) * 100;
      var yPercent = (y / rect.height) * 100;

      $image.css({
        transform: "scale(" + newScale + ")",
        "transform-origin": xPercent + "% " + yPercent + "%",
      });
    } else {
      $image.css({
        transform: "scale(1)",
        "transform-origin": "center center",
      });
    }

    $image.data("scale", newScale);
  });

  // Close modal when clicking on modal body (outside the image)
  $("#galleryModal .modal-body").on("click", function (e) {
    if (e.target === this) {
      $("#galleryModal").modal("hide");
    }
  });
})(jQuery);
