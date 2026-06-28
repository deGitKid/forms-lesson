// get the form, input, list, and the first li
const form = document.querySelector("#form");
const input = document.querySelector("#item-input");
const list = document.querySelector("#list");


// when the form is submitted, add a new li
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (input.value.trim() === "") {
    return;
  }

  // create a new li
  const newItem = document.createElement("li");
  newItem.textContent = input.value;

  // make the new li toggle "done" when clicked
  newItem.addEventListener("click", function () {
    newItem.classList.toggle("done");
  });

  // make the new li toggle "important" when double-clicked
  newItem.addEventListener("dblclick", function () {
    newItem.classList.toggle("important");
  });

  // create a delete button for this new li
  const newDeleteButton = document.createElement("button");
  newDeleteButton.textContent = "Delete";

  // when this delete button is clicked, remove this li
  newDeleteButton.addEventListener("click", function (event) {
    event.stopPropagation(); // keep the click from also toggling done
    newItem.remove();
  });

  // put the delete button inside the li
  newItem.appendChild(newDeleteButton);

  // add li to the list
  list.appendChild(newItem);

  // clear the input
  input.value = "";
});