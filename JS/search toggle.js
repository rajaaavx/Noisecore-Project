document.addEventListener('DOMContentLoaded', function() {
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