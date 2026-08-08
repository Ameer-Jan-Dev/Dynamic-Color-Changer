//! select the elements

const btn1El = document.querySelector(".btn1");
const btn2El = document.querySelector(".btn2");
const title = document.querySelector(".title");
const resetBtn = document.querySelector(".reset");
const bodyEl = document.querySelector("body");

//* Add Event Listeners
btn1El.addEventListener("click", function () {
  bodyEl.style.backgroundColor = "orange";
});

btn2El.addEventListener("click", () => {
  title.style.fontSize = "90px";
});

resetBtn.addEventListener("click", function () {
  bodyEl.style.backgroundColor = "";
  title.style.fontSize = "20px";
});
