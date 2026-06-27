const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

function orderMeal(mealName) {
  alert("You selected: " + mealName + " 🍽️");

  // Later upgrade option:
  // window.location.href = "https://wa.me/234XXXXXXXXXX?text=I want " + mealName;
}
function selectOrder(meal) {
  alert("You selected: " + meal);

  // Simulate flow:
  setTimeout(() => {
    alert("Redirecting to menu...");
  }, 1000);

  // Later upgrade:
  // window.location.href = "#menu";
}
