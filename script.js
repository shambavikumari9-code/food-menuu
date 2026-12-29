// Edit this array to add, remove, or change menu items.
const menuItems = [
  { name: "Masala Dosa", category: "Breakfast", price: 90, description: "Crispy dosa served with chutney and sambar.", emoji: "🥞" },
  { name: "Idli Sambar", category: "Breakfast", price: 60, description: "Soft steamed idlis with warm, flavorful sambar.", emoji: "🍽️" },
  { name: "Veg Sandwich", category: "Breakfast", price: 80, description: "Toasted sandwich with fresh vegetables and cheese.", emoji: "🥪" },
  { name: "Paneer Rice Bowl", category: "Lunch", price: 160, description: "Seasoned rice topped with tasty paneer curry.", emoji: "🍛" },
  { name: "Veg Biryani", category: "Lunch", price: 140, description: "Fragrant basmati rice cooked with vegetables and spices.", emoji: "🍚" },
  { name: "Classic Burger", category: "Lunch", price: 130, description: "A veggie patty with lettuce and house sauce.", emoji: "🍔" },
  { name: "Margherita Pizza", category: "Dinner", price: 220, description: "A simple favorite with tomato, basil, and cheese.", emoji: "🍕" },
  { name: "Paneer Tikka", category: "Dinner", price: 190, description: "Spiced paneer pieces with a fresh mint dip.", emoji: "🥘" },
  { name: "Chocolate Brownie", category: "Dinner", price: 100, description: "A rich chocolate treat for dessert.", emoji: "🍫" },
  { name: "Fresh Lime Soda", category: "Drinks", price: 50, description: "Refreshing lime drink, sweet or salted.", emoji: "🍋" },
  { name: "Mango Shake", category: "Drinks", price: 90, description: "Creamy mango shake made with ripe mangoes.", emoji: "🥭" },
  { name: "Cold Coffee", category: "Drinks", price: 100, description: "Chilled coffee blended until smooth.", emoji: "🥤" }
];

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

let selectedCategory = "All";

function renderMenu() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = `${item.name} ${item.description} ${item.category}`
      .toLowerCase()
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="menu-card">
      <div class="food-image" role="img" aria-label="${item.name}">${item.emoji}</div>
      <div class="card-content">
        <div class="card-top">
          <h3>${item.name}</h3>
          <span class="price">₹${item.price}</span>
        </div>
        <p>${item.description}</p>
        <span class="category-tag">${item.category}</span>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${filteredItems.length} item${filteredItems.length === 1 ? "" : "s"}`;
  emptyState.hidden = filteredItems.length !== 0;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;
  filters.querySelectorAll(".filter-btn").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });
  renderMenu();
});

searchInput.addEventListener("input", renderMenu);
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
