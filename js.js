const digital = document.getElementById("digital");
const CitySelect = document.getElementById("city");

function updateClock() {
    const City = CitySelect.value;

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone:City,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    digital.textContent = formatter.format(new Date());
}

setInterval(updateClock, 1000);
updateClock();

CitySelect.addEventListener("change", updateClock);
