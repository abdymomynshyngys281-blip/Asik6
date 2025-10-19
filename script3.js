const mouseBox = document.getElementById("mouseBox");


mouseBox.addEventListener("mouseover", function() {
  mouseBox.style.backgroundColor = "lightgreen";
  mouseBox.textContent = "Mouse Over!";
});


mouseBox.addEventListener("mouseout", function() {
  mouseBox.style.backgroundColor = "lightblue";
  mouseBox.textContent = "Hover over me!";
});


const inputField = document.getElementById("inputField");
const displayText = document.getElementById("displayText");

inputField.addEventListener("keyup", function() {
  displayText.textContent = inputField.value;
});


const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

document.getElementById("addBtn").addEventListener("click", function() {
  result.textContent = "Result: " + (Number(num1.value) + Number(num2.value));
});

document.getElementById("subBtn").addEventListener("click", function() {
  result.textContent = "Result: " + (Number(num1.value) - Number(num2.value));
});

document.getElementById("mulBtn").addEventListener("click", function() {
  result.textContent = "Result: " + (Number(num1.value) * Number(num2.value));
});

document.getElementById("divBtn").addEventListener("click", function() {
  if (Number(num2.value) === 0) {
    result.textContent = "Result: Cannot divide by zero!";
  } else {
    result.textContent = "Result: " + (Number(num1.value) / Number(num2.value));
  }
});
