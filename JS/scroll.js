document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.scroll-item');
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('hidden');
          } else {
            entry.target.classList.remove('visible');
            entry.target.classList.add('hidden');
          }
        });
      },
      {
        threshold: 0.3
      }
    );
  
    items.forEach(item => {
      observer.observe(item);
    });
  
    const searchContainer = document.querySelector('.search-container');
    const searchIcon = document.getElementById('searchIcon');
    const searchInput = document.getElementById('searchInput');
  
    searchIcon.addEventListener('click', () => {
      searchContainer.classList.toggle('active');
      if (searchContainer.classList.contains('active')) {
        searchInput.focus();
      } else {
        searchInput.value = '';
      }
    });
  
    document.addEventListener('click', function(e) {
      if (!searchContainer.contains(e.target) && !searchIcon.contains(e.target)) {
        searchContainer.classList.remove('active');
        searchInput.value = '';
      }
    });
  });
  