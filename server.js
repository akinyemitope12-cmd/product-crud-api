
const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3001;

// Temporary product storage
let products = [];

// 1. HOME ROUTE
app.get('/', (req, res) => {
    res.send('Welcome to my Product CRUD API');
});

// 2. GET ALL PRODUCTS
app.get('/products', (req, res) => {
    res.json(products);
});

// 3. CREATE A PRODUCT
app.post('/products', (req, res) => {
    const newProduct = {
        id: Date.now(),
        ...req.body
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product added successfully',
        product: newProduct
    });
});

// 4. UPDATE A PRODUCT
app.put('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);
    // 5. DELETE A PRODUCT
app.delete('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        p => p.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(productIndex, 1);

    res.json({
        message: 'Product deleted successfully'
    });
});

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.json({
        message: 'Product updated successfully',
        product: product
    });
});
// 5. DELETE A PRODUCT
app.delete('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        p => p.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(productIndex, 1);

    res.json({
        message: 'Product deleted successfully'
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
