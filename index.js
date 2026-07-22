const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];
// document.getElementById("password-one").textContent = randomPassword1;
// document.getElementById("password-two").textContent = randomPassword2;

let passwordLength = 15;
let passwordElOne = document.getElementById("password-elOne");
let passwordElTwo = document.getElementById("password-elTwo");

function getRandomCharacter() {
  let rendomChar = Math.floor(Math.random() * characters.length);
  return characters[rendomChar];
}

function getRandomPassword() {
  let randomPassword = "";
  for (let i = 0; i < passwordLength; i++) {
    randomPassword += getRandomCharacter();
  }
  return randomPassword;
}

function renderPasswords() {
  const passwordOne = getRandomPassword();
  const passwordTwo = getRandomPassword();
  passwordElOne.textContent = passwordOne;
  passwordElTwo.textContent = passwordTwo;
}

renderPasswords();
