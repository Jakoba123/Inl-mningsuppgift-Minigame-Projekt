// Change the text and color
const nameText = document.getElementById("nameText");

nameText.innerHTML = "Rock Papper, Scissors";

nameText.style.color = "blue";
// Create the score variable
let score = 0;
// Function to increase the score
function increaseBy(inputNumber) {
  score = score + inputNumber;
}
// Function to update the score on the page
function updateScore() {
  const text = document.getElementById("text");
  text.innerHTML = score
}

//Core Variables
let entries = [];

// Find the button
const button0 = document.getElementById("button0");
const SaveButton = document.getElementById("SaveButton");
// Listen for button clicks
button0.addEventListener("click", () => {
  increaseBy(1);

  updateScore();

});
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
function checkinput(personnummer) {
  if (personnummer.length === 10 || personnummer.length === 12) {
    return true;
  } else {
    return false;
  }
  return personnummer.length === 10;
}
function storeInput() {
  entries.push(textInput.value);
}
function showInput(){
  entries.forEach((entry) => {
    console.log(entry);
  });
}




