const dispArray = document.getElementsByClassName("color-display");
const hexValArray = document.getElementsByClassName("color-hex");
const seedColor = document.getElementById("seed");
const colorSelect = document.getElementById("colors");
const button = document.getElementById("color-btn");

function getRandomColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
        .toUpperCase();
}

seedColor.value = getRandomColor();
generateColors();

button.addEventListener("click", generateColors);

function generateColors() {
    const colorCode = seedColor.value.substring(1);
    const mode = colorSelect.value;

    fetch(`https://www.thecolorapi.com/scheme?hex=${colorCode}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(data => {
            data.colors.forEach((c, i) => {
                const hex = c.hex.value;
                dispArray[i].style.backgroundColor = hex;
                hexValArray[i].textContent = hex;
            });
        });
}

function copyText(i) {
    const text = hexValArray[i].textContent;
    navigator.clipboard.writeText(text);
    
    hexValArray[i].textContent = "Copied!";
    setTimeout(() => generateColors(), 600);
}
