let menuList = document.getElementById("menuList")

menuList.style.maxHeight = "0px"

function togglemenu() {
  if (menuList.style.maxHeight == "0px") {
    menuList.style.maxHeight = "300px"
    menuList.style.display = "block"
  }
  else {
    menuList.style.maxHeight = "0px"
    menuList.style.display = "none"
  }
}


document.addEventListener("DOMContentLoaded", () => {
  const inputId = document.getElementById("inputId");
  const resultDiv = document.getElementById("result");
  const errorDiv = document.getElementById("error");
  const searchBtn = document.getElementById("searchBtn");

  searchBtn.addEventListener("click", () => {
    resultDiv.style.display = "none";
    errorDiv.textContent = "";

    const Search = inputId.value.trim();

    if (!Search) {
      errorDiv.textContent = "Please Enter a food name";
      return;
    }

    const url = `http://localhost:3000/food`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        // ✅ Filter data based on input (case-insensitive)
        const filtered = data.filter(item =>
          item.name.toLowerCase().includes(Search.toLowerCase())
        );


        if (filtered.length === 0) {
          errorDiv.textContent = `No results found for "${Search}"`;
          return;
        }

        resultDiv.innerHTML = "";

        filtered.forEach((item) => {
          resultDiv.innerHTML += `
           <div class="card" style="width: 18rem;">
  <img src="${item.img}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${item.name}</h5>
    
    <p class="card-text">Category: ${item.category}</p>
    <a href="#" class="btn btn-primary">View More</a>
  </div>
</div>

          `;
        });

        resultDiv.style.display = "flex";
        resultDiv.style.flexWrap = "wrap";
        resultDiv.style.justifyContent = "center";
        resultDiv.style.gap = "20px";
        resultDiv.style.paddingLeft = "20px";
        resultDiv.style.paddingRight = "20px";
      })
      .catch((error) => {
        resultDiv.style.display = "none";
        errorDiv.textContent = "Error fetching data";
        console.error(error);
      });
  });
});
