document.addEventListener('DOMContentLoaded', function () {

    const searchBtn = document.querySelector('.search-icon'); 
    const searchWrap = document.querySelector('.search-wrapper');

    if (searchBtn && searchWrap) {
        searchBtn.addEventListener('click', function () {
            searchWrap.classList.toggle('active');
        });
    }

});