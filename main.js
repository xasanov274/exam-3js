let body = document.querySelector("body");
let narsa = document.querySelector("#narsa");
let price = document.querySelector("#price");
let input = document.querySelector("input");
let toggleBtn = document.querySelector(".dl");
let sec1 = document.querySelector(".sec1");
let loader = document.querySelector("#loader-block");

let allData = [];






window.addEventListener("DOMContentLoaded", function () {
  let color = localStorage.getItem("color") || "";
  body.className = color;
  toggleBtn.textContent = color.includes('light') ?  "🌙" : "🔆";
});

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("color", body.className);
  let color = localStorage.getItem("color");
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
});

allData.sort((a, b) => a.price - b.price);
console.log(allData);

allData.sort((a, b) => b.price - a.price);
console.log(allData);

price.addEventListener("change", (e) => {
  if (e.target.value === "osish") {
    allData.sort((a, b) => a.price - b.price);
  } else if (e.target.value === "kamayish") {
    allData.sort((a, b) => b.price - a.price);
  }
  renderData(allData);
});

async function GetData() {
  try {
    loader.style.display = "flex";
    let res = await fetch("https://fakestoreapi.com/products?limit=18");
    let data = await res.json();

    allData = data;
    renderData(data);

    input.addEventListener("input", function (e) {
      e.preventDefault();
      let searched = data.filter((card) =>
        card.title
          .toLowerCase()
          .trim("")
          .includes(input.value.toLowerCase().trim(""))
      );

      if (searched.length == 0) {
        sec1.innerHTML = `<h1>Card not found</h1>`;
      } else {
        sec1.innerHTML = null;
        renderData(searched);
      }
    });
    function sortAZ() {
      let sorted = data.filter((a, b) => b.name.localeCompare(a.name));
      sec1.innerHTML = null;
      renderData(sorted);
    }

    function sortAZ() {
      let sorted = data.filter((a, b) => a.name.localeCompare(b.name));
      sec1.innerHTML = null;
      renderData(sorted);
    }
  } catch (err) {
    console.log(err);
  } finally {
    loader.style.display = "none";
  }
}

GetData();

function renderData(data) {
  sec1.innerHTML = "";

  data.map((card) => {
    let div = document.createElement(`div`);

    div.addEventListener("click", function () {
      window.location.href = "./card.html";
      localStorage.setItem("abu", JSON.stringify(card));
    });

    div.innerHTML = `<div class='card'>
    <img src=${card.image}>
    <h4>${card.title}</h4>
    <p>${card.category}</p>
    <p>Narxi:${card.price}</p>
    </div>`;

    sec1.append(div);

    div.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "./card.html";
      localStorage.setItem("abu", JSON.stringify(card));
    });
  });
}

narsa.addEventListener("change", function () {
  let value = narsa.value; // tanlangan value

  if (value === "All") {
    renderData(allData); // hammasi
  } else {
    let filtered = allData.filter(
      (item) => item.category.toLowerCase() === value.toLowerCase()
    );
    renderData(filtered);
  }
});

