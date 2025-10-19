// Task 2. Changing Content
const paragraph = document.getElementById("text");
const changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function() {
  paragraph.textContent = "I am a second-year student at Astana IT University.";
});


// Task 3. Changing Styles
const colorBox = document.getElementById("colorBox");
const changeColorBtn = document.getElementById("changeColorBtn");
const changeFontSizeBtn = document.getElementById("changeFontSizeBtn");

changeColorBtn.addEventListener("click", function() {
  colorBox.style.backgroundColor = "lightgreen"; 
});

changeFontSizeBtn.addEventListener("click", function() {
  colorBox.style.fontSize = "24px"; 
});


// Task 4. Creating & Removing Elements
const addItemBtn = document.getElementById("addItemBtn");
const removeItemBtn = document.getElementById("removeItemBtn");
const itemList = document.getElementById("itemList");

addItemBtn.addEventListener("click", function() {
  const newItem = document.createElement("li");
  newItem.textContent = `Item ${itemList.children.length + 1}`;
  itemList.appendChild(newItem);
});

removeItemBtn.addEventListener("click", function() {
  if (itemList.lastElementChild) {
    itemList.removeChild(itemList.lastElementChild);
  }
});
