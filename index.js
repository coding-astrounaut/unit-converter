
const inputEl = document.getElementById("input");
const convertBtn = document.getElementById("convert");
const lengthEl = document.getElementById("length-conversion");
const volumeEl = document.getElementById("volume-conversion");
const massEl = document.getElementById("mass-conversion");
const errorEl = document.getElementById("error");

convertBtn.addEventListener("click", function () {
    let inputValue = inputEl.value;
    console.log(typeof inputValue);
    if (inputValue === '') {
        errorEl.textContent = "Please enter a valid number.";
        let inputValue = 0;
    } else {
        errorEl.textContent = "";
        convertUnits(inputValue);
    }
});

function convertStringGenerator(val, unit1, unit2, conversionFactor) {
    let convertedValue1 = (val * conversionFactor).toFixed(3);
    let convertedValue2 = (val / conversionFactor).toFixed(3);
    return `${val} ${unit1} = ${convertedValue1} ${unit2} | ${val} ${unit2} = ${convertedValue2} ${unit1}`;
}

function convertUnits(inputValue) {
    lengthEl.textContent = convertStringGenerator(inputValue, "meters", "feet", 3.28084);
    volumeEl.textContent = convertStringGenerator(inputValue, "liters", "gallons", 0.264172);
    massEl.textContent = convertStringGenerator(inputValue, "kilograms", "pounds", 2.20462);
}