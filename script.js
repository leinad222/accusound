document.addEventListener('DOMContentLoaded', () => {
    // NAVIGATION SCROLLING EFFECT
    const navBar = document.querySelector('nav');

    function updateNavScrollEffect() {
        if (window.scrollY > 0) {
            navBar.classList.add('nav-scrolled');
        } else {
            navBar.classList.remove('nav-scrolled');
        }
    }

    updateNavScrollEffect();
    document.addEventListener('scroll', updateNavScrollEffect);

    // MOBILE HAMBURGER MENU FUNCTIONALITY
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = document.querySelectorAll('#mobile-menu a');

    if (hamburgerMenu) {
        hamburgerMenu.setAttribute('aria-expanded', 'false');
        hamburgerMenu.addEventListener('click', (e) => {
            e.preventDefault();
            hamburgerMenu.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            hamburgerMenu.setAttribute('aria-expanded', String(hamburgerMenu.classList.contains('active')));
        });
    }

    // Close mobile menu when a link is clicked
    mobileMenuLinks.forEach((link) => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            hamburgerMenu.setAttribute('aria-expanded', 'false');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && mobileMenu.classList.contains('active')) {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            hamburgerMenu.setAttribute('aria-expanded', 'false');
        }
    });

    // PRODUCT CARDS DISPLAY - Show all cards by default
    let productSections = document.querySelectorAll('.product-section');
    productSections.forEach((section) => {
        let productCards = section.querySelectorAll('.product-card');
        productCards.forEach((card) => {
            card.classList.add('active');
        });
    });

    // ADDING ITEMS TO WISHLIST
    const wishlist = {};
    const heartButtons = document.querySelectorAll('.heart-button');

    heartButtons.forEach((button, index) => {
        button.setAttribute('data-wishlist-id', index);
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            let productCard = button.closest('.product-card');
            let productName = productCard.querySelector('.product-text-container h1').textContent;
            let productPrice = productCard.querySelector('.product-text-container p').textContent;
            let productId = button.getAttribute('data-wishlist-id');

            if (button.classList.contains('active')) {
                // Remove from wishlist
                delete wishlist[productId];
                button.classList.remove('active');
            } else {
                // Add to wishlist
                if (!wishlist[productId]) {
                    wishlist[productId] = {
                        id: productId,
                        name: productName,
                        price: productPrice
                    };
                }
                button.classList.add('active');
            }

            let totalWishlistQty = Object.keys(wishlist).length;
            let wishListCount = document.querySelector('#wishlist-link span');
            let mobileWishlistCount = document.querySelector('#mobile-wishlist-link span');
            if (wishListCount) {
                wishListCount.innerHTML = totalWishlistQty;
            }
            if (mobileWishlistCount) {
                mobileWishlistCount.innerHTML = totalWishlistQty;
            }
        });
    });

    // ADDING ITEMS TO CART
    const cart = {};
    const cartButtons = document.querySelectorAll('.product-card .blue-button');

    cartButtons.forEach((button, index) => {
        button.setAttribute('data-cart-id', index);
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            let productCard = button.closest('.product-card');
            let productName = productCard.querySelector('.product-text-container h1').textContent;
            let productPrice = productCard.querySelector('.product-text-container p').textContent;
            let productId = button.getAttribute('data-cart-id');

            if (button.classList.contains('active')) {
                // Remove from cart
                delete cart[productId];
                button.classList.remove('active');
                button.innerHTML = 'Add To Cart';
            } else {
                // Add to cart
                if (!cart[productId]) {
                    cart[productId] = {
                        id: productId,
                        name: productName,
                        price: productPrice
                    };
                }
                button.classList.add('active');
                button.innerHTML = 'Remove';
            }

            let totalCartQty = Object.keys(cart).length;
            let cartCount = document.querySelector('#cart-link span');
            let mobileCartCount = document.querySelector('#mobile-cart-link span');
            if (cartCount) {
                cartCount.innerHTML = totalCartQty;
            }
            if (mobileCartCount) {
                mobileCartCount.innerHTML = totalCartQty;
            }
        });
    });

    // NAVBAR CART AND WISHLIST BUTTON HANDLERS
    const cartLink = document.getElementById('cart-link');
    const wishlistLink = document.getElementById('wishlist-link');
    const mobileCartLink = document.getElementById('mobile-cart-link');
    const mobileWishlistLink = document.getElementById('mobile-wishlist-link');

    const handleCartClick = (e) => {
        e.preventDefault();
        const totalCartQty = Object.keys(cart).length;
        if (totalCartQty > 0) {
            const cartDetails = Object.values(cart)
                .map((item, i) => `${i + 1}. ${item.name} - ${item.price}`)
                .join('\n');
            alert(`You have ${totalCartQty} item(s) in your cart:\n\n${cartDetails}`);
        } else {
            alert('Your cart is empty');
        }
    };

    const handleWishlistClick = (e) => {
        e.preventDefault();
        const totalWishlistQty = Object.keys(wishlist).length;
        if (totalWishlistQty > 0) {
            const wishlistDetails = Object.values(wishlist)
                .map((item, i) => `${i + 1}. ${item.name} - ${item.price}`)
                .join('\n');
            alert(`You have ${totalWishlistQty} item(s) in your wishlist:\n\n${wishlistDetails}`);
        } else {
            alert('Your wishlist is empty');
        }
    };

    if (cartLink) {
        cartLink.addEventListener('click', handleCartClick);
    }
    if (mobileCartLink) {
        mobileCartLink.addEventListener('click', handleCartClick);
    }

    if (wishlistLink) {
        wishlistLink.addEventListener('click', handleWishlistClick);
    }
    if (mobileWishlistLink) {
        mobileWishlistLink.addEventListener('click', handleWishlistClick);
    }

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            if (!contactForm.checkValidity()) {
                return;
            }

            const confirmation = confirm('Send your message via email?');
            if (!confirmation) {
                e.preventDefault();
            }
        });
    }

    // SLIDESHOW - Navigation for product cards
    const slideshowContainers = document.querySelectorAll('.slideshow-buttons-container');

    slideshowContainers.forEach((container) => {
        const prevButton = container.querySelector('.prev-button');
        const nextButton = container.querySelector('.next-button');

        if (prevButton && nextButton) {
            const section = container.closest('.product-section');
            const productsContainer = section ? section.querySelector('.product-cards-container ul') : null;

            if (productsContainer) {
                const firstCard = productsContainer.querySelector('.product-card');
                const cardWidth = firstCard ? Math.round(firstCard.getBoundingClientRect().width) : 280;
                const scrollAmount = cardWidth + 20;

                const scrollProducts = (distance) => {
                    productsContainer.scrollBy({
                        left: distance,
                        behavior: 'smooth'
                    });
                };

                prevButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollProducts(-scrollAmount);
                });

                nextButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollProducts(scrollAmount);
                });
            }
        }
    });
});