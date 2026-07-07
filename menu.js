// Centralized menu items database
const menuItems = [
    {
        id: 1,
        title: "The Ultimate Crunch",
        price: "$13.50",
        description: "Double avocado base, crunchy chickpeas, shredded carrots, cucumber, quinoa, and a tangy ginger-lime vinaigrette.",
        imageWebp: "images/menu-1.webp",
        fallbackImg: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80",
        altText: "The Ultimate Crunch Bowl with sliced avocado, quinoa, and fresh vegetables."
    },
    {
        id: 2,
        title: "Spicy Ahi Harvest",
        price: "$15.00",
        description: "Sashimi-grade ahi tuna balanced with hass avocado halves, edamame, spicy mayo drizzle, and warm brown rice.",
        imageWebp: "images/menu-2.webp",
        fallbackImg: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80",
        altText: "Spicy Ahi Harvest Bowl featuring diced tuna, avocado cubes, and edamame over brown rice."
    }
];

// Function to render featured items on the homepage
function renderFeaturedMenu() {
    const menuContainer = document.getElementById('featured-menu-grid');
    if (!menuContainer) return; // Prevents errors if this script runs on other pages

    menuContainer.innerHTML = menuItems.map(item => `
        <article class="menu-card">
            <div class="menu-img-container">
                <img src="${item.imageWebp}" alt="${item.altText}" onerror="this.src='${item.fallbackImg}'">
            </div>
            <div class="menu-info">
                <div class="menu-header">
                    <h3 class="menu-title">${item.title}</h3>
                    <span class="menu-price">${item.price}</span>
                </div>
                <p class="menu-description">${item.description}</p>
                <a href="menu.html" class="btn btn-outline" aria-label="Customize ${item.title}">Customize</a>
            </div>
        </article>
    `).join('');
}

// Run the function when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', renderFeaturedMenu);