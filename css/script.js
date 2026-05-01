const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("descrease");
const sizeEl = document.getElementById("size");
const clearButton = document.getElementById("clearIcon");
const colorSelector = document.getElementById("colorSelector");

let size = 5;
let isPressed = false;
let color = "#000";
let x;
let y;

canvas.addEventListener("mousedown", (e) => {
    isPressed = true;
    x = e.offsetX;
    y = e.offsetY;
});

canvas.addEventListener("mouseup", () => {
    isPressed = false;
    x = undefined;
    y = undefined;
});

canvas.addEventListener("mouseleave", () => {
    isPressed = false;
});

canvas.addEventListener("mousemove", (e) => {
    if (isPressed) {
        const x3 = e.offsetX;
        const y3 = e.offsetY;
        drawCircle(x3, y3);
        drawLine(x, y, x3, y3);
        x = x3;
        y = y3;
    }
});

function drawCircle(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function drawLine(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 2;
    ctx.stroke();
}

function updateSizeOnScreen() {
    sizeEl.textContent = size;
}

increaseButton.addEventListener("click", () => {
    size += 1;

    if (size > 50) {
        size = 50;
    }
    updateSizeOnScreen();
});

decreaseButton.addEventListener("click", () => {
    size -= 1;
    if (size - 1 < 1) {
        size = 1;
    }
    updateSizeOnScreen();
});

colorSelector.addEventListener("change", (e) => {
    color = e.target.value;
});

clearButton.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});