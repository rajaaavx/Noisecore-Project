// Sample deals data
const dealsData = [
    {
      id: 1,
      name: "Noisecore Pro Headphones",
      category: "headphones",
      originalPrice: 299.99,
      currentPrice: 199.99,
      discount: "33% OFF",
      image: "../asset/promo 1.png",
      badge: "HOT DEAL",
      endDate: "2023-12-31"
    },
    {
      id: 2,
      name: "Noisecore Air Buds",
      category: "earbuds",
      originalPrice: 179.99,
      currentPrice: 129.99,
      discount: "35% OFF",
      image: "../asset/promo 3.png",
      badge: "LIMITED",
      endDate: "2023-11-30"
    },
    {
      id: 3,
      name: "Noisecore Boom Speaker",
      category: "speakers",
      originalPrice: 249.99,
      currentPrice: 199.99,
      discount: "30% OFF",
      image: "../asset/promo 2.png",
      badge: "NEW",
      endDate: "2023-12-15"
    },
    {
      id: 4,
      name: "Noisecore Studio Pro",
      category: "headphones",
      originalPrice: 349.99,
      currentPrice: 249.99,
      discount: "29% OFF",
      image: "../asset/promo 4.png",
      badge: "POPULAR",
      endDate: "2023-12-20"
    }
  ];
  
  const dealsContainer = document.getElementById('dealsContainer');
  const dealCategoryFilter = document.getElementById('deal-category');
  
  document.addEventListener('DOMContentLoaded', () => {
    renderDeals();
    setupCountdown();
    setupEventListeners();
  });
  
  function renderDeals(filterCategory = 'all') {
    dealsContainer.innerHTML = '';
    
    const filteredDeals = filterCategory === 'all' 
      ? dealsData 
      : dealsData.filter(deal => deal.category === filterCategory);
    
    if (filteredDeals.length === 0) {
      dealsContainer.innerHTML = '<p class="no-deals">No deals available in this category</p>';
      return;
    }
    
    filteredDeals.forEach(deal => {
      const dealCard = document.createElement('div');
      dealCard.className = 'deal-card';
      dealCard.innerHTML = `
        <div class="deal-badge">${deal.badge}</div>
        <img src="${deal.image}" alt="${deal.name}">
        <div class="deal-info">
          <h3>${deal.name}</h3>
          <div class="deal-price">
            <span class="current-price">$${deal.currentPrice.toFixed(2)}</span>
            <span class="original-price">$${deal.originalPrice.toFixed(2)}</span>
            <span class="discount">${deal.discount}</span>
          </div>
          <p class="deal-expiry">Offer ends: ${formatDate(deal.endDate)}</p>
          <button class="deal-button">Get This Deal</button>
        </div>
      `;
      dealsContainer.appendChild(dealCard);
    });
  }
  
  function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }
  
  function setupCountdown() {
    const countdownElement = document.getElementById('countdown');
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 48); // 48 hours from now
    
    function updateCountdown() {
      const now = new Date();
      const diff = endTime - now;
      
      if (diff <= 0) {
        countdownElement.textContent = "Offer expired!";
        return;
      }
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      countdownElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
  
  function setupEventListeners() {
    dealCategoryFilter.addEventListener('change', (e) => {
      renderDeals(e.target.value);
    });
    
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('deal-button')) {
        const dealCard = e.target.closest('.deal-card');
        const dealName = dealCard.querySelector('h3').textContent;
        alert(`Added ${dealName} to your cart!`);
      }
    });
  }