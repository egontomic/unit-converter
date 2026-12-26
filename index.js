const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
let conversionLengthEl= document.getElementById("conversion-length-el")
let conversionVolumeEl = document.getElementById("conversion-volume-el")
let conversionMassEl = document.getElementById("conversion-mass-el")

convertBtn.addEventListener("click", function() {
    if (inputEl.value > 0) {
        convertLength()
        convertVolume()
        convertMass()
    } else {
        console.log("Please enter a number greater than zero.")
    }
})

function convertLength() {
    let baseString = `${inputEl.value} meters = ${(inputEl.value * 3.28084).toFixed(2)} feet | ${inputEl.value} feet = ${(inputEl.value * 0.3048).toFixed(2)} meters`
    conversionLengthEl.innerHTML = `<p>${baseString}</p>`
}

function convertVolume() {
    let baseString = `${inputEl.value} liters = ${(inputEl.value * 0.264).toFixed(2)} gallons | ${inputEl.value} gallons = ${(inputEl.value * 3.78541).toFixed(2)} liters`
    conversionVolumeEl.innerHTML = `<p>${baseString}<p>`
}

function convertMass() {
    let baseString = `${inputEl.value} kilos = ${(inputEl.value * 2.20462).toFixed(2)} pounds | ${inputEl.value} pounds = ${(inputEl.value * 0.453592).toFixed()} kilos`
    conversionMassEl.innerHTML = `<p>${baseString}<p>`
}