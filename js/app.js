// Change the text and color
const nameText = document.getElementById("nameText");

nameText.innerHTML = "Rock Papper, Scissors";

nameText.style.color = "blue";
// Create the win, lose and Draw variable

// Function to increase the seperates variables

// Function to update the seperates variables on the page


//Core Variables
let entries = [];

// Find the button
const SaveButton = document.getElementById("SaveButton");
// Listen for button clicks

let textInput = document.getElementById("textInput");

textInput.addEventListener("focusout", () => {
  console.log("Hey!");
  console.log(checkinput(textInput.value));
});


//Refrences
textInput = document.getElementById("textInput");
console.log(checkinput(textInput.value));

//events
textInput.addEventListener("focusout", () => {

//Save this somewhere
  storeInput();
  showInput();
})
console.log(checkinput(textInput.value))

//Functions
function checkinput(choice) {
  if (choice.length === 4 || choice.length === 5 || choice.length === 8) {
    return true;
  } else {
    return false;
  }
  return choice.length === 10;
}
function storeInput() {
  entries.push(textInput.value);
}
function showInput(){
  entries.forEach((entry) => {
    console.log(entry);
  });
}




