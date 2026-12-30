// 3. Homepage — მომხმარებლების შეფასებების სლაიდერი
const reviewSlider = document.getElementById("review-slider");
if (reviewSlider) {
  document.getElementById("next-review").addEventListener("click", function () {
    reviewSlider.scrollBy({ left: reviewSlider.firstElementChild.offsetWidth + 20, behavior: "smooth" });
  });

  document.getElementById("previous-review").addEventListener("click", function () {
    reviewSlider.scrollBy({ left: -(reviewSlider.firstElementChild.offsetWidth + 20), behavior: "smooth" });
  });
}

