// YOUR CODE HERE

// getRandomInt() - gets a random number between 1 and 100
// is_dark(hex) - takes in a hex number (for example #123456) and returns true if it's dark and false if it's light.

const radioInput = document.querySelector("#fav_color");
const radioOutput = document.querySelector("#radio-output");
const numInput = document.querySelector("#num-input");
const numOutput = document.querySelector("#num-output");
const textInput = document.querySelector("#text-input");
const textOutput = document.querySelector("#text-output");
const continentAlert = document.querySelector("#sr-continent-alert");

// const antarctica = ["ANTARCTICA"];
// const northAmerica = ["NORTHAMERICA", "NORTH AMERICA"];
// const southAmerica = ["SOUTHAMERICA", "SOUTH AMERICA"];
// const asia = ["ASIA"];
// const europe = ["EUROPE"];
// const africa = ["AFRICA"];
// const australia = ["AUSTRALIA", "OCEANIA"];

const continents = {
    "northAmerica" : {
        name: [ 'NORTHAMERICA' , 'NORTH AMERICA' ]
    } ,
    "southAmerica" : {
        name: [ 'SOUTHAMERICA' , 'SOUTH AMERICA' ]
    } ,
    "europe" : {
        name: [ 'EUROPE' ]
    } ,
    "asia" : {
        name: [ 'ASIA' ]
    } ,
    "africa" : {
        name: [ 'AFRICA' ]
    } ,
    "antarctica" : {
        name: [ 'ANTARCTICA' ]
    } ,
    "australia" : {
        name: [ 'AUSTRALIA' , 'OCEANIA' ]
    }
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

const checkContinent = (e) => {
    const continentInput = e.target.value.toUpperCase().replace(" ", "");
    console.log(continentInput);
    let check = 0

    Object.values(continents).forEach(
        (continent) => {
            console.log(continent,continentInput
            )
            if (check==0){
                //check==0 is added because the loop will keep checking throughout the whole array/list, even if it finds that an input matches a string in the list before getting to the end of the list. Updating check by making it 1 when a match is found ensures that when the loop continues checking in each item in the list, the ifelse statement for check==0 remains false. W/o this fix, the function kept saying that whatever you input is not a continent unless you input Australia/Oceania which is at the end of the list. For example, if I input europe (which is in the middle of the list), it is in the list but the next strings in the list (such as asia and ending with australia) is not Europe, overriding the result and making it say that europe is not found in the list.
                if(continent.name.includes(continentInput)) {
                    continentAlert.innerHTML = `<p> ${continentInput} is a continent! </p>`;
                    check=1;
                } else {
                    continentAlert.innerHTML = `<p> ${continentInput} is not a continent! </p>`
                }
            }
        }
    )
}

textInput.addEventListener('change', checkContinent);