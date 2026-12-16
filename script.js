// YOUR CODE HERE

// getRandomInt() - gets a random number between 1 and 100
// is_dark(hex) - takes in a hex number (for example #123456) and returns true if it's dark and false if it's light.

const radioInput = document.querySelector("#fav_color");
const radioOutput = document.querySelector("#radio-output");
const numInput = document.querySelector("#num-input");
const numOutput = document.querySelector("#num-output");
const textInput = document.querySelector("#text-input");
const textOutput = document.querySelector("#text-output");

let continents = {
  "Antarctica" : {
    name: 'ANTARCTICA' , 
} ,
  "North America" : {
    name: 'NORTHAMERICA' , 'NORTH AMERICA',
} ,
  "South America" : {
    name: 'SOUTHAMERICA' , 'SOUTH AMERICA',
} ,
  "Europe" : {
    name: `EUROPE` ,
} ,
  "Africa" : {
    name: `AFRICA` ,
} ,
  "Asia" : {
    name: 'ASIA' ,
} ,
}

const displayColor = (e) => {
    //the color that was selected
    const color = e.target.value;
    console.log(color);
    if (color == `blue`) {
        radioOutput.innerHTML = `<p> You picked blue💙! </p>`;
    }
    if (color == `green`) {
        radioOutput.innerHTML = `<p> You picked green💚! </p>`;
    }
    if (color == `pink`) {
        radioOutput.innerHTML = `<p> You picked pink🩷! </p>`;
    }
    if (color == `black`) {
        radioOutput.innerHTML = `<p> You picked black🖤! </p>`;
    }
}

radioInput.addEventListener('change', displayColor);

const randomNumber = getRandomInt();
console.log(randomNumber);

const checkNumber = (e) => {
    const input = e.target.valueAsNumber
    console.log(input);
    let rightAnswer = randomNumber;

    if (input == rightAnswer) {
        numOutput.innerHTML = `<p> ${input} is the correct answer! Goodjob!!! </p>`
    } else if (input >= rightAnswer) {
        numOutput.innerHTML = `<p> Not ${input}, guess lower! </p>`
    } else if (input <= rightAnswer) {
        numOutput.innerHTML = `<p> Not ${input}, guess higher! </p>`
    }
}

numInput.addEventListener('change', checkNumber);

