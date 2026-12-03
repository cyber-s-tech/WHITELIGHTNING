const searchInput = document.getElementById('searchInput');
const searchToggle = document.getElementById('searchToggle'); // The button that shows/hides the input

function performSearch() {
    // Check if the input exists to avoid errors
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();
    const isShopPage = document.getElementById('products') !== null;

    if (isShopPage) {
        // --- SHOP PAGE LOGIC: Filter live ---
        const productCards = document.querySelectorAll('.product');
        productCards.forEach(card => {
            const productName = card.querySelector('h3').innerText.toLowerCase();
            // Using flex or block depending on your CSS, but 'block' is your current default
            card.style.display = productName.includes(searchTerm) ? 'block' : 'none';
        });
    } else {
        // --- HOME PAGE LOGIC: Redirect only if there is a term ---
        if (searchTerm !== "") {
            window.location.href = `shop.html?query=${encodeURIComponent(searchTerm)}`;
        }
    }
}

// 1. Listen for the "Enter" key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// 2. LIVE SEARCH: Filter as you type (Optional but better UX)
searchInput.addEventListener('input', () => {
    const isShopPage = document.getElementById('products') !== null;
    if (isShopPage) {
        performSearch();
    }
});

// 3. TOGGLE & FOCUS: Ensures the search opens and is ready to type
if (searchToggle) {
    searchToggle.addEventListener('click', () => {
        const isHidden = (searchInput.style.display === 'none' || searchInput.style.display === '');
        searchInput.style.display = isHidden ? 'block' : 'none';

        if (isHidden) {
            searchInput.focus();
        }
    });
}
