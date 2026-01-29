// Product Data
const products = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones with Noise Cancellation",
        category: "Electronics",
        price: 2999,
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 2,
        title: "Smart Watch Fitness Tracker with Heart Rate Monitor",
        category: "Electronics",
        price: 4999,
        rating: 4.3,
        reviews: 856,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 3,
        title: "Men's Cotton Casual T-Shirt - Pack of 3",
        category: "Fashion",
        price: 799,
        rating: 4.2,
        reviews: 2341,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 4,
        title: "Women's Running Shoes - Lightweight and Comfortable",
        category: "Fashion",
        price: 1899,
        rating: 4.6,
        reviews: 987,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 5,
        title: "The Psychology of Money - Bestselling Book",
        category: "Books",
        price: 349,
        rating: 4.8,
        reviews: 3456,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 6,
        title: "Atomic Habits by James Clear - Hardcover",
        category: "Books",
        price: 599,
        rating: 4.9,
        reviews: 5678,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 7,
        title: "Stainless Steel Pressure Cooker - 5 Litre",
        category: "Home & Kitchen",
        price: 2499,
        rating: 4.4,
        reviews: 1567,
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 8,
        title: "Non-Stick Cookware Set - 7 Pieces",
        category: "Home & Kitchen",
        price: 3999,
        rating: 4.3,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 9,
        title: "Remote Control Racing Car - Kids Toy",
        category: "Toys",
        price: 1299,
        rating: 4.5,
        reviews: 654,
        image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 10,
        title: "Building Blocks Set - 500 Pieces",
        category: "Toys",
        price: 899,
        rating: 4.7,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 11,
        title: "Laptop Stand - Adjustable Aluminum",
        category: "Electronics",
        price: 1499,
        rating: 4.4,
        reviews: 432,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 12,
        title: "Wireless Mouse - Ergonomic Design",
        category: "Electronics",
        price: 599,
        rating: 4.2,
        reviews: 789,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 13,
        title: "Women's Leather Handbag - Premium Quality",
        category: "Fashion",
        price: 2499,
        rating: 4.6,
        reviews: 543,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 14,
        title: "Men's Formal Shoes - Black Leather",
        category: "Fashion",
        price: 1999,
        rating: 4.3,
        reviews: 876,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 15,
        title: "Fiction Novel Collection - 3 Books Set",
        category: "Books",
        price: 999,
        rating: 4.5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 16,
        title: "Electric Kettle - 1.5L Stainless Steel",
        category: "Home & Kitchen",
        price: 899,
        rating: 4.4,
        reviews: 1432,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
        prime: true
    },
    {
        id: 17,
        title: "Puzzle Game - 1000 Pieces",
        category: "Toys",
        price: 499,
        rating: 4.6,
        reviews: 321,
        image: "https://images.unsplash.com/photo-1609775095876-05ce0bb2f525?w=400&h=400&fit=crop",
        prime: false
    },
    {
        id: 18,
        title: "USB C Hub - 7 in 1 Multiport Adapter",
        category: "Electronics",
        price: 1299,
        rating: 4.5,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
        prime: true
    }
];

// Shopping Cart
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
    updateCartCount();
});

// Display Products
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <div class="product-category">${product.category}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
            <span class="currency">₹</span>${product.price.toLocaleString('en-IN')}
        </div>
        ${product.prime ? '<div class="product-prime">✓ Prime</div>' : ''}
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    
    return card;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('Added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCartItems();
}

// Update Cart Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            displayCartItems();
        }
    }
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

// Display Cart Items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '₹0.00';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${itemTotal.toLocaleString('en-IN')}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    cartTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart Modal
    document.querySelector('.cart').addEventListener('click', function() {
        document.getElementById('cartModal').classList.add('active');
        displayCartItems();
    });
    
    document.getElementById('closeCart').addEventListener('click', function() {
        document.getElementById('cartModal').classList.remove('active');
    });
    
    document.getElementById('cartModal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
    
    // Filter Buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            if (category === 'all') {
                displayProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                displayProducts(filtered);
            }
        });
    });
    
    // Search Functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Back to Top
    document.getElementById('backToTop').addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Checkout Button
    document.querySelector('.checkout-btn').addEventListener('click', function() {
        if (cart.length > 0) {
            alert('Proceeding to checkout... (This is a demo)');
        } else {
            alert('Your cart is empty!');
        }
    });
}

// Search Function
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayProducts(products);
        return;
    }
    
    const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(filtered);
    
    // Reset filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 70px;
        right: 20px;
        background-color: #232f3e;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
