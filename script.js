$(function () {
  // Current year in the footer
  $(".year").text(new Date().getFullYear());

  // Mobile navigation
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
  });

  // Smooth reveal animation when sections enter the screen
  function revealOnScroll() {
    $(".reveal").each(function () {
      const elementTop = $(this).offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height() - 45;
      if (elementTop < windowBottom) $(this).addClass("visible");
    });
  }
  revealOnScroll();
  $(window).on("scroll", revealOnScroll);

  // Print or save the resume as PDF
  $(".print-btn").on("click", function () {
    window.print();
  });

  // Small hover interaction for feature cards
  $(".feature-card").on("mouseenter", function () {
    $(this).find(".feature-arrow").text("↗");
  }).on("mouseleave", function () {
    $(this).find(".feature-arrow").text("↗");
  });
});
