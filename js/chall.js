const pizzaUrl = `https://forkify-api.herokuapp.com/api/search?q=pizza`;
let allMeals;
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

async function getRecipes(meal) {
  let res = await fetch(
    `https://forkify-api.herokuapp.com/api/search?q=${meal}`
  );
  let data = await res.json();
  allMeals = data.recipes;

  displayMeals();
}

function displayMeals() {
  let items = ``;
  allMeals.forEach(function (element, index) {
    console.log(element);
    console.log("Index", index);

    items += `
                 <div class="col-md-6 col-lg-3">
                        <div class="card h-100">
                            <img src="${
                              element.image_url
                            }" alt="" class="card-img-top">
                            <div class="card-body">
                                <h2 class="card-title" title="${
                                  element.title
                                }">${element.title.split(" ", 2).join(" ")}</h2>
                                <p class="card-text">Publisher <span class="text-danger ">${
                                  element.publisher
                                }</span> </p>
                            </div>
                            <div class="card-footer">
                                <h6>${index + 1}</h6>
                                <button
                                  data-bs-toggle="modal"
            data-bs-target="#modalId"
             onclick="getDetails(${
               element.recipe_id
             })" class="btn btn-primary w-100">show</button>
                            </div>
                        </div>
                    </div>
            
            
            
            
            
            
            `;
  });
  document.querySelector("#mealsShow").innerHTML = items;
}

getRecipes("bean");

//listener events//
//inPut
// searchInput.addEventListener('input',function(e){
//     let value = e.target.value;
//     console.log(value);
//     getRecipes(value)

// })
//Btn
searchBtn.addEventListener("click", function () {
  getRecipes(searchInput.value);
});

async function getDetails(index) {
  let res = await fetch(
    `https://forkify-api.herokuapp.com/api/get?rId=${index}`
  );
  let data = await res.json();
  let meal = data.recipe.ingredients;
  console.log(meal);

  document.querySelector("#modalData").innerHTML = `
  <img src="${data.recipe.image_url}" class="w-100" alt="${data.recipe.title}">
    <h3 class="mt-2">${data.recipe.title}</h3>
    <div class="mealInfo">
    <div class="d-flex justify-content-between align-items-center mt-3">
    <h4 class="text-primary">Ingredients:</h4>
    <button id="copyBtn" class="btn btn-primary btn-sm">Copy</button>
  </div>    <ul class="list-unstyled  p-2" id="ingredients"></ul></div>

    
    `;
  let list = document.getElementById("ingredients");

  meal.forEach((element) => {
    list.innerHTML += `<li>${element}</li>`;
  });
  document.querySelector("#copyBtn").addEventListener("click", () => {
    let textToCopy = meal.join("\n");

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert("Ingredients copied!");
      })
      .catch(() => {
        alert("Copy failed!");
      });
  });
}
