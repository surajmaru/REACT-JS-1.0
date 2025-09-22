// script.js
function searchItems() {
    const searchQuery = document.getElementById('search-bar').value.toLowerCase();
    const items = document.querySelectorAll('.product-item');
  
    items.forEach(item => {
      const itemName = item.getAttribute('data-name').toLowerCase();
      if (itemName.includes(searchQuery)) {
        item.style.display = 'block'; // Show the item if it matches the search query
      } else {
        item.style.display = 'none'; // Hide the item if it doesn't match
      }
    });
  }
  