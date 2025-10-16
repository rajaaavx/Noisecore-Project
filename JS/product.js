// Sample product data
const productsData = [
  {
      id: 1,
      name: "Noisecore Pro Headphones",
      type: "Wireless Headphones",
      originalPrice: 299.99,
      currentPrice: 199.99,
      discount: "33% OFF",
      rating: 4.5,
      reviews: 142,
      category: "headphones",
      image: "../asset/product headphone.png",
      badge: "BEST SELLER",
      colors: ["Black", "Silver", "Blue"],
      features: ["Active Noise Cancellation", "30-hour battery", "Bluetooth 5.0"]
  },
  {
      id: 2,
      name: "Noisecore Air Buds",
      type: "Wireless Earbuds",
      originalPrice: 179.99,
      currentPrice: 129.99,
      discount: "28% OFF",
      rating: 4.2,
      reviews: 87,
      category: "earbuds",
      image: "../asset/product airbuds.png",
      badge: "LIMITED",
      colors: ["White", "Black"],
      features: ["Touch controls", "IPX7 waterproof", "24-hour battery"]
  },
  {
      id: 3,
      name: "Noisecore Boom Speaker",
      type: "Portable Speaker",
      originalPrice: 249.99,
      currentPrice: 199.99,
      discount: "20% OFF",
      rating: 4.7,
      reviews: 56,
      category: "speakers",
      image: "../asset/product speaker.png",
      badge: "NEW",
      colors: ["Red", "Black"],
      features: ["360° sound", "30-hour battery", "Party mode"]
  },
  {
      id: 4,
      name: "Noisecore Studio Pro",
      type: "Over-Ear Headphones",
      originalPrice: 349.99,
      currentPrice: 249.99,
      discount: "29% OFF",
      rating: 4.8,
      reviews: 201,
      category: "headphones",
      image: "../asset/product overhead earphone.png",
      badge: "PREMIUM",
      colors: ["Black", "Brown"],
      features: ["Hi-Res audio", "Memory foam", "Foldable design"]
  },
  {
      id: 5,
      name: "Noisecore Mini Buds",
      type: "Wireless Earbuds",
      originalPrice: 129.99,
      currentPrice: 89.99,
      discount: "31% OFF",
      rating: 4.0,
      reviews: 64,
      category: "earbuds",
      image: "../asset/product earphone.png",
      badge: "SALE",
      colors: ["White", "Pink", "Green"],
      features: ["Compact design", "12-hour battery", "Wireless charging"]
  },
  {
      id: 6,
      name: "Noisecore Party Box",
      type: "Bluetooth Speaker",
      originalPrice: 199.99,
      currentPrice: 149.99,
      discount: "25% OFF",
      rating: 4.3,
      reviews: 92,
      category: "speakers",
      image: "../asset/product speaker.png",
      badge: "HOT",
      colors: ["Black", "Blue"],
      features: ["RGB lights", "Bass boost", "20-hour battery"]
  },
  {
      id: 7,
      name: "Noisecore Quiet Pro",
      type: "Noise Cancelling Earbuds",
      originalPrice: 229.99,
      currentPrice: 179.99,
      discount: "22% OFF",
      rating: 4.6,
      reviews: 118,
      category: "earbuds",
      image: "../asset/product airbuds.png",
      badge: "BEST DEAL",
      colors: ["Black", "White"],
      features: ["Active Noise Cancellation", "Transparency mode", "Wireless charging"]
  },
  {
      id: 8,
      name: "Noisecore Bass X",
      type: "Bass Headphones",
      originalPrice: 199.99,
      currentPrice: 149.99,
      discount: "25% OFF",
      rating: 4.4,
      reviews: 76,
      category: "headphones",
      image: "../asset/product headphone.png",
      badge: "POPULAR",
      colors: ["Red", "Black"],
      features: ["Extra bass", "Comfort fit", "30-hour battery"]
  }
];

const productGrid = document.querySelector('.product-grid');
const categoryFilter = document.getElementById('category');
const sortFilter = document.getElementById('sort');
const applyFiltersBtn = document.getElementById('applyFilters');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageIndicator = document.getElementById('pageIndicator');

let currentPage = 1;
const itemsPerPage = 8;
let filteredProducts = [...productsData];

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupEventListeners();
});

function setupEventListeners() {
  applyFiltersBtn.addEventListener('click', applyFilters);
  prevPageBtn.addEventListener('click', goToPrevPage);
  nextPageBtn.addEventListener('click', goToNextPage);
}

function applyFilters() {
  currentPage = 1;
  const category = categoryFilter.value;
  const sortBy = sortFilter.value;
  
 
  if (category === 'all') {
      filteredProducts = [...productsData];
  } else {
      filteredProducts = productsData.filter(product => product.category === category);
  }
  

  switch(sortBy) {
      case 'newest':
          filteredProducts.sort((a, b) => b.id - a.id);
          break;
      case 'price-low':
          filteredProducts.sort((a, b) => a.currentPrice - b.currentPrice);
          break;
      case 'price-high':
          filteredProducts.sort((a, b) => b.currentPrice - a.currentPrice);
          break;
      default: // popular
          filteredProducts.sort((a, b) => b.rating - a.rating);
  }
  
  renderProducts();
}

function renderProducts() {

  productGrid.innerHTML = '';

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);
  
  updatePaginationControls();
  

  if (productsToShow.length === 0) {

      productGrid.innerHTML = '<p class="no-products">No products match your filters. Try different criteria.</p>';
      return;
  }
  
  productsToShow.forEach(product => {
      const productCard = document.createElement('div');

      productCard.className = 'product-card';
      productCard.innerHTML = `

          ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
          <div class="product-image">
              <img src="${product.image}" alt="${product.name}" loading="lazy">
          </div>

          <div class="product-info">
              <h3>${product.name}</h3>
              <p class="product-type">${product.type}</p>
              <div class="product-price">
                  <span class="current-price">$${product.currentPrice.toFixed(2)}</span>
                  ${product.originalPrice > product.currentPrice ? 
                      `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                       <span class="discount">${product.discount}</span>` : ''}
              </div>

              <div class="product-rating">
                  ${generateStarRating(product.rating)} <span>(${product.reviews})</span>
              </div>
              <div class="product-actions">
                  <button class="product-button add-to-cart">Add to Cart</button>
                  <button class="product-button view-details">View Details</button>
              </div>
          </div>

      `;
      productGrid.appendChild(productCard);
      

      const addToCartBtn = productCard.querySelector('.add-to-cart');
      const viewDetailsBtn = productCard.querySelector('.view-details');
      
      addToCartBtn.addEventListener('click', () => {


          addToCart(product);
      });
      
      viewDetailsBtn.addEventListener('click', () => {
          viewProductDetails(product);
      });
  });
}

function generateStarRating(rating) {

  let stars = '';
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  for (let i = 0; i < fullStars; i++) {

      stars += '<i class="fas fa-star"></i>';
  }
  
  if (hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
  }
  
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
      stars += '<i class="far fa-star"></i>';
  }
  
  return stars;
}


function updatePaginationControls() {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
  prevPageBtn.disabled = currentPage === 1;

  nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
}

function goToPrevPage() {
  if (currentPage > 1) {
      currentPage--;
      renderProducts();

      window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToNextPage() {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  if (currentPage < totalPages) {
      currentPage++;

      renderProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });

  }
}

function addToCart(product) {
  console.log(`Added ${product.name} to cart`);

  alert(`${product.name} has been added to your cart!`);

}

function viewProductDetails(product) {
  
  console.log(`Viewing details for ${product.name}`);
  alert(`Product: ${product.name}\nPrice: $${product.currentPrice.toFixed(2)}\nRating: ${product.rating}/5\nFeatures: ${product.features.join(', ')}`);
}