function filterProducts(category) {
    const products = document.querySelectorAll('.product-box');

    products.forEach(product => {
        if (category === 'all' || product.classList.contains(category)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

document.getElementById('searchInput').addEventListener('keyup', function () {
    const searchValue = this.value.toLowerCase();
    const products = document.querySelectorAll('.product-box');

    products.forEach(product => {
        const text = product.innerText.toLowerCase();
        product.style.display = text.includes(searchValue) ? 'block' : 'none';
    });
});
let orderList = [];

// Add product to order
document.querySelectorAll('.order-btn').forEach(button => {
    button.addEventListener('click', () => {
        const product = button.getAttribute('data-product');
        orderList.push(product);
        alert(product + ' added to order');
    });
});

// Category filtering
document.querySelectorAll('.category-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        filterProducts(category);
    });
});

function filterProducts(category) {
    document.querySelectorAll('.product-card').forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Search filter
document.getElementById('searchInput').addEventListener('keyup', function () {
    const value = this.value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(value) ? 'block' : 'none';
    });
});

// Send order via WhatsApp
document.getElementById('sendOrderBtn').addEventListener('click', () => {
    if (orderList.length === 0) {
        alert('No products selected');
        return;
    }

    const message = 'Hello Denlikmar Enterprise,%0A%0AI would like to order:%0A- ' +
        orderList.join('%0A- ');

    const phone = '254726368616';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
});
