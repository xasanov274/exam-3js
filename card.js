let card = JSON.parse(localStorage.getItem("abu"));
let div = document.createElement("div")
let block = document.querySelector(".block")
let back = document.querySelector(".back")
let toggleBtn = document.querySelector(".dl");
let body = document.querySelector("body")

back.addEventListener("click", function () {
    window.location.href = "./index.html";
});

div.innerHTML = `
<img src=${card.image}>
    <span class='text'>
    <h3>${card.description.slice(0, 207)}</h3>
        <span id='star'><i class="fas fa-star" style="color: #FFD43B;"></i> ${card.rating.rate}</span>
        <p id='category'>${card.category}</p>
        <p>$ ${card.price}</p>
        <button onclick='buyed()' id='buy'><i class="fas fa-cart-plus"></i> Buy</button>
    </span>
`;

block.append(div)


window.addEventListener("DOMContentLoaded", function () {
  let color = localStorage.getItem("color")
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
//   body.classList.add(color)
})



toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("color", body.classList)
  let color = localStorage.getItem("color")
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
});