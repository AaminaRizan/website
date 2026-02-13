document.addEventListener("DOMContentLoaded", () => {
   
    const menuButton = document.querySelector('.menu-icon');
    const menu = document.getElementById('menu');

    if (menuButton && menu) {
        menuButton.addEventListener('click', () => {
            menu.classList.toggle('active'); // Toggle 'active' class
        });

        
        document.addEventListener('click', (event) => {
            if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
                menu.classList.remove('active');
            }
        });
    }

    
    const shopButton = document.querySelector('.shop-button');
    if (shopButton) {
        shopButton.addEventListener('click', () => {
            alert("Redirecting to New Collection...");
            // window.location.href = "/collections/july-collection";
        });
    }

    
    const carousel = document.getElementById('carousel');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');

    if (carousel && scrollLeftBtn && scrollRightBtn) {
        scrollLeftBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -300, behavior: 'smooth' });
        });

        scrollRightBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
});



