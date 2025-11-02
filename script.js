const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); 
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop,
            behavior: 'smooth' 
        });
    });
});

const collectionItems = document.querySelectorAll('.collection .item img');

collectionItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05)'; 
        item.style.transition = 'transform 0.3s ease'; 
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1)';
    }); 
});

const shopNowButton = document.querySelector('.btn'); 

shopNowButton.addEventListener('click', () => {
    window.location.href = "shop-now.html"; 
});
