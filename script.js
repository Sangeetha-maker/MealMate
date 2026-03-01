// Menu items with default data
const defaultMenuItems = [
    {
      id: 1,
      name: "Idly",
      price: 30,
      image: "idli.jpeg", // Idli image
      description: "Soft and fluffy steamed rice cakes"
    },
    {
      id: 2,
      name: "Dosai",
      price: 50,
      image: "dosai.jpg", // Dosai image
      description: "Crispy golden crepe with delicious filling"
    },
    {
      id: 3,
      name: "Poori",
      price: 40,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
      description: "Deep-fried bread served with curry"
    },
    {
      id: 4,
      name: "Pongal",
      price: 45,
      image: "pongal.jpg", // Pongal image
      description: "Traditional rice and lentil dish"
    },
    {
      id: 5,
      name: "Vadai",
      price: 25,
      image: "vadai.jpeg", // Vadai image [web:8]
      description: "Crispy lentil fritters"
    },
    {
      id: 6,
      name: "Tea",
      price: 15,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
      description: "Hot and refreshing tea"
    },
    {
      id: 7,
      name: "Coffee",
      price: 20,
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=300&fit=crop",
      description: "Rich and aromatic coffee"
    }
  ];
  

// Initialize application
let menuItems = [];
let cart = [];
let currentEditId = null;
let orders = [];

// Authentication
const MANAGER_USERNAME = 'manager';
const MANAGER_PASSWORD = 'admin123';
let isAuthenticated = false;

// Load data from localStorage
function loadData() {
    const savedMenu = localStorage.getItem('menuItems');
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    const savedAuth = localStorage.getItem('isAuthenticated');
    
    menuItems = savedMenu ? JSON.parse(savedMenu) : defaultMenuItems;
    cart = savedCart ? JSON.parse(savedCart) : [];
    orders = savedOrders ? JSON.parse(savedOrders) : [];
    isAuthenticated = savedAuth === 'true' ? true : false;
    
    // Update local images in saved menu items
    let menuUpdated = false;
    const idliItem = menuItems.find(item => item.id === 1 && item.name.toLowerCase().includes('idly'));
    if (idliItem && idliItem.image !== 'idli.jpeg') {
        idliItem.image = 'idli.jpeg';
        menuUpdated = true;
    }
    const dosaiItem = menuItems.find(item => item.id === 2 && item.name.toLowerCase().includes('dosai'));
    if (dosaiItem && dosaiItem.image !== 'dosai.jpg') {
        dosaiItem.image = 'dosai.jpg';
        menuUpdated = true;
    }
    const pongalItem = menuItems.find(item => item.id === 4 && item.name.toLowerCase().includes('pongal'));
    if (pongalItem && pongalItem.image !== 'pongal.jpg') {
        pongalItem.image = 'pongal.jpg';
        menuUpdated = true;
    }
    const vadaiItem = menuItems.find(item => item.id === 5 && item.name.toLowerCase().includes('vadai'));
    if (vadaiItem && vadaiItem.image !== 'vadai.jpeg') {
        vadaiItem.image = 'vadai.jpeg';
        menuUpdated = true;
    }
    
    // Save default menu if first time, or update if images were changed
    if (!savedMenu || menuUpdated) {
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
    }
    
    renderMenu();
    renderCart();
    updateCartCount();
    if (isAuthenticated) {
        renderManageMenu();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Navigation
function showSection(section, element) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`${section}-section`).classList.add('active');
    if (element) {
        element.classList.add('active');
    } else {
        // Find and activate the correct button
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.textContent.toLowerCase().includes(section.toLowerCase()) || 
                btn.onclick.toString().includes(section)) {
                btn.classList.add('active');
            }
        });
    }
}

// Check authentication before showing manage menu
function checkAuthBeforeManage(element) {
    if (isAuthenticated) {
        showSection('manage', element);
        renderManageMenu();
    } else {
        document.getElementById('login-modal').style.display = 'block';
        document.getElementById('username').focus();
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    // Clear previous errors
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
    
    // Validate credentials
    if (username === MANAGER_USERNAME && password === MANAGER_PASSWORD) {
        isAuthenticated = true;
        localStorage.setItem('isAuthenticated', 'true');
        
        // Close modal
        closeLoginModal();
        
        // Show manage section
        showSection('manage', document.querySelectorAll('.nav-btn')[2]);
        renderManageMenu();
        
        showNotification('Login successful! Welcome Manager.');
    } else {
        errorDiv.textContent = 'Invalid username or password!';
        errorDiv.classList.add('show');
        document.getElementById('password').value = '';
        document.getElementById('password').focus();
    }
}

// Close login modal
function closeLoginModal() {
    document.getElementById('login-modal').style.display = 'none';
    document.getElementById('login-form').reset();
    document.getElementById('login-error').classList.remove('show');
    document.getElementById('login-error').textContent = '';
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        isAuthenticated = false;
        localStorage.setItem('isAuthenticated', 'false');
        
        // Switch to menu section
        showSection('menu', document.querySelectorAll('.nav-btn')[0]);
        
        showNotification('Logged out successfully!');
    }
}

// Render Menu
function renderMenu() {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${item.name}'">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description || ''}</p>
                <div class="menu-item-price">₹${item.price.toFixed(2)}</div>
                <button onclick="addToCart(${item.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Add to Cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;
    
    const cartItem = cart.find(c => c.id === itemId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    
    saveData();
    renderCart();
    updateCartCount();
    
    // Show animation
    showNotification(`${item.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveData();
    renderCart();
    updateCartCount();
}

// Update Quantity
function updateQuantity(itemId, change) {
    const cartItem = cart.find(c => c.id === itemId);
    if (!cartItem) return;
    
    cartItem.quantity += change;
    if (cartItem.quantity <= 0) {
        removeFromCart(itemId);
        return;
    }
    
    saveData();
    renderCart();
    updateCartCount();
}

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        subtotalEl.textContent = '₹0.00';
        taxEl.textContent = '₹0.00';
        totalEl.textContent = '₹0.00';
        return;
    }
    
    cartItems.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-price">₹${itemTotal.toFixed(2)}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    totalEl.textContent = `₹${total.toFixed(2)}`;
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) return;
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveData();
        renderCart();
        updateCartCount();
        showNotification('Cart cleared!');
    }
}

// Generate QR Code
function generateQR() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    document.getElementById('qr-amount').textContent = `₹${total.toFixed(2)}`;
    document.getElementById('qr-modal').style.display = 'block';
    
    // Clear previous QR code
    document.getElementById('qr-code').innerHTML = '';
    
    // Generate QR code with payment info
    const paymentData = JSON.stringify({
        amount: total.toFixed(2),
        items: cart.map(item => `${item.name} x${item.quantity}`).join(', ')
    });
    
    new QRCode(document.getElementById('qr-code'), {
        text: `upi://pay?pa=restaurant@upi&pn=Restaurant&am=${total.toFixed(2)}&cu=INR&tn=Restaurant Bill`,
        width: 200,
        height: 200
    });
}

// Close QR Modal
function closeQRModal() {
    document.getElementById('qr-modal').style.display = 'none';
}

// Complete Payment
function completePayment() {
    if (cart.length === 0) return;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    // Create order
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        subtotal: subtotal,
        tax: tax,
        total: total
    };
    
    orders.push(order);
    saveData();
    
    // Clear cart
    cart = [];
    saveData();
    renderCart();
    updateCartCount();
    
    closeQRModal();
    showNotification('Payment completed! Order saved.');
    
    // Switch to menu section
    showSection('menu', document.querySelectorAll('.nav-btn')[0]);
}

// Print Bill
function printBill() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Bill</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 20px;
                        max-width: 600px;
                        margin: 0 auto;
                    }
                    h1 {
                        text-align: center;
                        color: #333;
                        border-bottom: 3px solid #667eea;
                        padding-bottom: 10px;
                    }
                    .bill-item {
                        display: flex;
                        justify-content: space-between;
                        padding: 10px 0;
                        border-bottom: 1px solid #eee;
                    }
                    .bill-total {
                        margin-top: 20px;
                        padding-top: 20px;
                        border-top: 2px solid #667eea;
                        font-size: 1.2em;
                        font-weight: bold;
                    }
                    .bill-summary {
                        margin-top: 10px;
                    }
                    .bill-summary div {
                        display: flex;
                        justify-content: space-between;
                        padding: 5px 0;
                    }
                </style>
            </head>
            <body>
                <h1>Restaurant Bill</h1>
                <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                <hr>
                ${cart.map(item => `
                    <div class="bill-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
                <div class="bill-summary">
                    <div>
                        <span>Subtotal:</span>
                        <span>₹${subtotal.toFixed(2)}</span>
                    </div>
                    <div>
                        <span>Tax (5%):</span>
                        <span>₹${tax.toFixed(2)}</span>
                    </div>
                    <div class="bill-total">
                        <span>Total:</span>
                        <span>₹${total.toFixed(2)}</span>
                    </div>
                </div>
                <hr>
                <p style="text-align: center; margin-top: 30px;">Thank you for your visit!</p>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Manage Menu - Render
function renderManageMenu() {
    const manageList = document.getElementById('manage-items-list');
    manageList.innerHTML = '';
    
    menuItems.forEach(item => {
        const manageItem = document.createElement('div');
        manageItem.className = 'manage-item';
        manageItem.innerHTML = `
            <div class="manage-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)} - ${item.description || 'No description'}</p>
            </div>
            <div class="manage-item-actions">
                <button class="btn-edit" onclick="editMenuItem(${item.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-delete" onclick="deleteMenuItem(${item.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        manageList.appendChild(manageItem);
    });
}

// Save Menu Item
function saveMenuItem(event) {
    event.preventDefault();
    
    const id = document.getElementById('item-id').value;
    const name = document.getElementById('item-name').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const image = document.getElementById('item-image').value;
    const description = document.getElementById('item-description').value;
    
    if (id) {
        // Edit existing item
        const index = menuItems.findIndex(item => item.id === parseInt(id));
        if (index !== -1) {
            menuItems[index] = {
                ...menuItems[index],
                name,
                price,
                image,
                description
            };
        }
    } else {
        // Add new item
        const newId = menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1;
        menuItems.push({
            id: newId,
            name,
            price,
            image,
            description
        });
    }
    
    saveData();
    renderMenu();
    renderManageMenu();
    resetForm();
    showNotification(id ? 'Item updated!' : 'Item added!');
}

// Edit Menu Item
function editMenuItem(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    document.getElementById('item-id').value = item.id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-image').value = item.image;
    document.getElementById('item-description').value = item.description || '';
    document.getElementById('form-title').textContent = 'Edit Item';
    
    // Scroll to form
    document.getElementById('manage-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete Menu Item
function deleteMenuItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    menuItems = menuItems.filter(item => item.id !== id);
    saveData();
    renderMenu();
    renderManageMenu();
    showNotification('Item deleted!');
}

// Reset Form
function resetForm() {
    document.getElementById('menu-form').reset();
    document.getElementById('item-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Item';
    currentEditId = null;
}

// Load Sales Report
function loadSalesReport() {
    const monthInput = document.getElementById('report-month').value;
    const selectedMonth = monthInput || new Date().toISOString().slice(0, 7);
    
    const monthOrders = orders.filter(order => {
        const orderMonth = order.date.slice(0, 7);
        return orderMonth === selectedMonth;
    });
    
    const totalSales = monthOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = monthOrders.length;
    const avgOrder = totalOrders > 0 ? totalSales / totalOrders : 0;
    
    document.getElementById('total-sales').textContent = `₹${totalSales.toFixed(2)}`;
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('avg-order').textContent = `₹${avgOrder.toFixed(2)}`;
    
    const reportDetails = document.getElementById('report-details');
    if (monthOrders.length === 0) {
        reportDetails.innerHTML = '<p>No sales data for this month</p>';
        return;
    }
    
    reportDetails.innerHTML = monthOrders.map(order => {
        const date = new Date(order.date).toLocaleString();
        const itemsList = order.items.map(item => `${item.name} x${item.quantity}`).join(', ');
        return `
            <div class="report-order">
                <div class="report-order-header">
                    <span class="report-order-date">${date}</span>
                    <span class="report-order-total">₹${order.total.toFixed(2)}</span>
                </div>
                <div class="report-order-items">${itemsList}</div>
            </div>
        `;
    }).join('');
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    
    // Set current month in report
    const now = new Date();
    const monthString = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    document.getElementById('report-month').value = monthString;
    loadSalesReport();
    
    // Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('qr-modal');
        if (event.target === modal) {
            closeQRModal();
        }
    };
});

// Add CSS animations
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

