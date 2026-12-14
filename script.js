//Global declarations
const form = document.getElementById("features-form");
const nameInput = document.getElementById("foodName");
const descInput = document.getElementById("description");
const countInput = document.getElementById("count");
const uploadBtn = document.getElementById("uploadBtn");
const listEl = document.getElementById("food-list");
const totalEl = document.getElementById("caloriesCount");
const resetBtn = document.getElementById("resetBtn");


//login declaration
const loginForm = document.getElementById("login-form");
const loginUsername = document.getElementById("login-username");
const loginPasscode = document.getElementById("login-passcode");
const loginBtn = document.getElementById("login-btn");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkInput();
})



function checkInput () {
    const password = loginPasscode.value.trim();
    const username = loginUsername.value.trim();

    if (username === "")
        alert ("Enter a username")
        if (password.length < 8){
            alert("The password entered should be 5 characters or more")
        }
    else {
        console.log(`Welcome back ${username}`);
        window.location.href = "features.html";
    }
}
loginBtn.addEventListener("click",checkInput);

// Local Storage 
const STORAGE_KEY = "foodItems";
let items = [];


function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function load() {
  try {
    items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    items = [];
  }
}

//function to add items
function addItem(name, description, calories) {
  items.push({ id: Date.now(), name: name, description: description, calories: calories });
  save();
  render();
}

function removeItem(id) {
  items = items.filter(function (item) {
    return item.id !== id;
  });
  save();
  render();
}

function updateItem(id, calories) {
  const item = items.find(function (item) {
    return item.id === id;
  });
  item.calories = calories;
  save();
  showTotal();
}

function resetItems() {
  items = [];
  save();
  render();
}

// Display the total
function showTotal() {
  let total = 0;
  items.forEach(function (item) {
    total += item.calories;
  });
  totalEl.textContent = "Total calories: " + total + " kcal";
}

function render() {
  listEl.innerHTML = "";

  items.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "flex items-center gap-3 bg-white border rounded-lg p-3 mb-2";
    li.innerHTML =
   li.innerHTML = `
    <div class="flex-1">
    <p class="font-medium"></p>
    <p class="text-xs text-gray-400"></p>
    </div>
    <input type="number" min="1" class="calorie-input w-14 border-b border-gray-300 text-right focus:outline-none" data-id="${item.id}" value="${item.calories}">
    <span class="text-xs text-gray-400">kcal</span>
    <button type="button" class="remove-btn text-gray-400 hover:text-red-500 ml-2" data-id="${item.id}">✕</button>
`;

    // textContent keeps user text safe
    const paragraphs = li.querySelectorAll("p");
    paragraphs[0].textContent = item.name;
    paragraphs[1].textContent = item.description;

    listEl.appendChild(li);
  });

  showTotal();
}

//  Fetch calories from calories.json 
async function getCalories(food) {
  try {
    const response = await fetch("calories.json");
    const data = await response.json();
    return data[food.toLowerCase()] || null;
  } catch (error) {
    return null;
  }
}


function handleAdd() {
  const name = nameInput.value.trim();
  const description = descInput.value.trim();
  const calories = Number(countInput.value);

  if (name === "" || calories < 1) {
    alert("Form is empty");
    return;
  }

  addItem(name, description, calories);
  form.reset();
}

uploadBtn.addEventListener("click", handleAdd);

form.addEventListener("submit", function (event) {
  event.preventDefault();
  handleAdd();
});


listEl.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    removeItem(Number(event.target.dataset.id));
  }
});


listEl.addEventListener("change", function (event) {
  if (event.target.classList.contains("calorie-input")) {
    const calories = Number(event.target.value);
    if (calories >= 1) {
      updateItem(Number(event.target.dataset.id), calories);
    }
  }
});

resetBtn.addEventListener("click", resetItems);

load();
render();
