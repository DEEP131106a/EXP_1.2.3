let count = 0;
let circles = [];

function drawCircle(event) {
  let box = document.getElementById("box");

  let circle = document.createElement("div");
  circle.className = "circle";

  circle.style.left = event.offsetX + "px";
  circle.style.top = event.offsetY + "px";

  box.appendChild(circle);
  circles.push(circle);

  count++;
  document.getElementById("count").innerText = count;
}

function undo() {
  if (circles.length > 0) {
    let last = circles.pop();
    last.remove();
    count--;
    document.getElementById("count").innerText = count;
  }
}
