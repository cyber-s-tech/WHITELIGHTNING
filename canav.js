const hamburgerBtn = document.getElementById('hamburgerBtn');
const offcanvasEl = document.getElementById('mobileMenu');

offcanvasEl.addEventListener('show.bs.offcanvas', () => {
    hamburgerBtn.innerHTML = '<i class="bi bi-x-lg"></i>';
});

offcanvasEl.addEventListener('hidden.bs.offcanvas', () => {
    hamburgerBtn.innerHTML = '<i class="bi bi-list"></i>';
});