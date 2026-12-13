const stars = document.getElementById("stars");
const moon = document.getElementById("moon");
const mountains3 = document.getElementById("mountains3");
const mountains4 = document.getElementById("mountains4");
const river = document.getElementById("river");
const boat = document.getElementById("boat");
const elsaka = document.querySelector(".Elsaka");
const mainSection = document.querySelector(".main");

window.addEventListener("scroll", () => {
    const value = window.scrollY;

    if (stars) stars.style.left = `${value}px`;
    if (moon) moon.style.top = `${value * 4}px`;
    if (mountains3) mountains3.style.top = `${value * 2}px`;
    if (mountains4) mountains4.style.top = `${value * 1.5}px`;
    if (river) river.style.top = `${value}px`;
    if (boat) {
        boat.style.top = `${value}px`;
        boat.style.left = `${value * 3}px`;
    }

    if (elsaka) {
        elsaka.style.fontSize = `${value}px`;

        if (value >= 80) {
            elsaka.style.fontSize = "80px";
            elsaka.style.position = "fixed";
        } else {
            elsaka.style.position = "";
        }

        if (value >= 478) {
            elsaka.style.display = "none";
        } else {
            elsaka.style.display = "block";
        }
    }

    if (mainSection) {
        if (value >= 127) {
            mainSection.style.background = "linear-gradient(#376281, #10001f)";
        } else {
            mainSection.style.background = "linear-gradient(#200016, #10001f)";
        }
    }
});
