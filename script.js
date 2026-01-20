const conversions = {
  celciusToFarenheit: (celcius) => celcius * (9 / 5) + 32,
  kilogramsToPounds: (kilograms) => kilograms * 2.2,
  kilometersToMiles: (kilometers) => kilometers * 0.62137,
};

function convertCelciusToFarenheit() {
  const celciusInput = id("celcius");
  const farenheitInput = id("farenheit");

  const celcius = parseInt(celciusInput?.value);

  if (!celcius) {
    alert("Celcius must provided.");
    return;
  }

  if (isNaN(celcius)) return;

  const farenheit = conversions.celciusToFarenheit(celcius);

  farenheitInput.value = farenheit;
}

function convertKilogramsToPounds() {
  const kilogramsInput = id("kilograms");
  const poundsInput = id("pounds");

  const kilograms = parseInt(kilogramsInput?.value);

  if (!kilograms) {
    alert("Kilograms must provided.");
    return;
  }

  if (isNaN(kilograms)) return;

  const pounds = conversions.kilogramsToPounds(kilograms);

  poundsInput.value = pounds;
}

function convertKilometersToMiles() {
  const kilometersInput = id("kilometers");
  const milesInput = id("miles");

  const kilometers = parseInt(kilometersInput?.value);

  if (!kilometers) {
    alert("Kilometers must provided.");
    return;
  }

  if (isNaN(kilometers)) return;

  const miles = conversions.kilometersToMiles(kilometers);

  milesInput.value = miles;
}

function id(elementId) {
  return document.getElementById(elementId);
}

function goHome() {
  window.location.assign("/");
}