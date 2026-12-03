
document.addEventListener('DOMContentLoaded', function () {

    const tabs = document.querySelectorAll('.tab-btn');
    const maps = document.querySelectorAll('.map-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {

            tabs.forEach(t => t.classList.remove('active'));
            maps.forEach(m => m.classList.remove('active'));

            this.classList.add('active');

            const target = this.getAttribute('data-map');
            const panel = document.getElementById(target);

            if (panel) {
                panel.classList.add('active');
            }
        });
    });

});
