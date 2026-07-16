// ===== FAQ PAGE SCRIPT =====

document.addEventListener("DOMContentLoaded", function () {
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  faqItems.forEach(function (item) {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");

      // Close all others (single-open accordion, matches reference behavior)
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        other
          .querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });
});
