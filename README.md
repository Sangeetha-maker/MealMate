# Restaurant Billing System

A modern, feature-rich restaurant billing system built with HTML, CSS, and JavaScript.

## Features

- **Menu Display**: View all menu items with images, descriptions, and prices
- **Cart Management**: Add items to cart, update quantities, and remove items
- **CRUD Operations**: Create, Read, Update, and Delete menu items
- **Billing**: Automatic calculation with tax (5%)
- **QR Code Payment**: Generate QR code for payment
- **Print Bill**: Print bill in a formatted layout
- **Clear Cart**: Clear all items from cart
- **Monthly Sales Report**: View sales reports by month
- **Manage Menu**: Add, edit, and delete menu items
- **Local Storage**: All data is saved locally in the browser

## Default Menu Items

- Idly - ₹30
- Dosai - ₹50
- Poori - ₹40
- Pongal - ₹45
- Vadai - ₹25
- Tea - ₹15
- Coffee - ₹20

## How to Use

1. Open `index.html` in a web browser
2. **Menu Section**: Browse menu items and click "Add to Cart" to add items
3. **Cart Section**: 
   - View cart items
   - Adjust quantities using +/- buttons
   - Click "Pay Now" to generate QR code
   - Click "Print Bill" to print the bill
   - Click "Clear Cart" to remove all items
4. **Manage Menu Section**: 
   - Add new menu items
   - Edit existing items
   - Delete items
5. **Sales Report Section**: 
   - Select a month
   - View total sales, orders, and average order value
   - View detailed order history

## Technologies Used

- HTML5
- CSS3 (with modern gradients and animations)
- JavaScript (ES6+)
- QRCode.js (for QR code generation)
- Font Awesome (for icons)
- LocalStorage (for data persistence)

## Browser Support

Works on all modern browsers that support:
- ES6 JavaScript
- LocalStorage API
- CSS Grid and Flexbox

## Notes

- All data is stored in browser's localStorage
- Images are loaded from external URLs (Unsplash)
- QR code uses UPI payment format
- Tax is set to 5% (can be modified in script.js)

## Customization

You can customize:
- Menu items in `script.js` (defaultMenuItems array)
- Tax rate in `script.js` (currently 5%)
- Colors and styling in `style.css`
- QR code payment details in `script.js` (generateQR function)

