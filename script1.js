//this is not in use, but was part of an exercise to illustrated external scripts being used in html. FYI is was a script module in the head content. ;-) <script type="module" src=""></script>


//Button event example 1

const btn2 = document.querySelector("#btn2");
btn2.onclick = () => alert("Hello World");

//button event example 2

const btn3 = document.querySelector("#btn3");
btn3.addEventListener("click", () => {
  alert("Hello World");
});

//buttons alert functions - the HTML actually calls this via the onclick= method 

function alertFunction() {
  alert("YAY! YOU DID IT!");
}

// Other button example:
//an example for button changing and const in a function creation!
const btnStart = document.querySelector("#startButton");
const txtStart = document.querySelector("#startText");

btnStart.addEventListener("click", () => {
  updateBtn(); 
  createParagraph();
});

function updateBtn() {
  if (btnStart.textContent === "Start machine") {
    btnStart.textContent = "Stop machine";
    txtStart.textContent = "The machine has started!";
  } else {
    btnStart.textContent = "Start machine";
    txtStart.textContent = "The machine is stopped.";
  }
}    

function createParagraph() {
  const para = document.createElement("p");
  para.textContent = "You clicked a button!";
  txtStart.appendChild(para);
}


// ***Button Loops***
// buttons is a node list. It looks and acts much like an array.
const buttons = document.querySelectorAll("button");

// we use the .forEach method to iterate through each button
buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    alert(button.id);
  });
});

//end of ***button Loops ***

//Camelise words exercise:

function capitaliseWord(item, i, array) {
  if (i > 0) {
        array[i] = item.charAt(0).toUpperCase() + item.slice(1).toLowerCase();
      }
}

  function camelize(word) {
    let arr = word.split("-");
    arr.forEach(capitaliseWord);
    return arr.join("");
  }


  //OR (ignore that it is called camelise2!!)

  function camelize2(word) {
    let splits =  word.split("-")
    for (i = 1; i >= splits.length; i++) {
      splits[i] = splits[i].charAt(0).toUpperCase() + splits[i].slice(1).toLowerCase();
      }
    return splits.join("");
  }

  // OR

function camelize3(str) {
  return str
    .split('-') 
    // splits 'my-long-word' into array ['my', 'long', 'word']
    
    .map(
      (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
      // capitalizes first letters of all array items except the first one,converts ['my', 'long', 'word'] into ['my', 'Long', 'Word']
    )
    
    .join('');
    // joins ['my', 'Long', 'Word'] into 'myLongWord'
  }

/*
const camelize = str => {return str.split("-")
.map((word,i) => {if (i >= 1) {return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()}
else {return word}})
.join("");}
*/

/*
function camelize (str) {
return str
.split("-")
.map((word, i) => i >= 1 ? word[0].toUpperCase() + word.slice(1) : word)
.join("");
} */



  // Exercise Filter Range

  let arr = [5, 3, 8, 1 ]
  let filtered = filterRange(arr, 1, 4);


  function filterRange(arr, a, b) {
  // added brackets around the expression for better readability
  return arr.filter(item => (a <= item && item <= b));
}

// alert( filtered ); // 3,1 (matching values)

// alert( arr ); // 5,3,8,1 (not modified)



//Take Names example, to take the first name from the users and add it to an array in let names.
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = users.map(item => item.name);
console.log(names)
//Also done in the longer form :
// let names = users.map(takeNames);
// function takeNames (item) {return item.name}



 john = { name: "John", surname: "Smith", id: 1 };
 pete = { name: "Pete", surname: "Hunt", id: 2 };
 mary = { name: "Mary", surname: "Key", id: 3 };

function getFullName (item) {
  return [item.name, item.surname].join("");
   
}

let usersMapped = users.map(getFullName)
console.log(usersMapped)
