const express = require('express');
const router = express.Router();
const ProductManager = require('../managers/ProductManager');

const manager = new ProductManager('./src/data/products.json');

router.get('/', async (req, res) => {
    const products = await manager.getProducts();
    res.json(products);
});

router.get('/:pid', async (req, res) => {
    const productId = parseInt(req.params.pid);
    const product = await manager.getProductById(productId);
    
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
});

router.post('/', async (req, res) => {
    const { title, description, code, price, stock, category } = req.body;

    if (!title || !description || !code || !price || !stock || !category) {
        return res.status(400).json({ error: 'Todos los campos excepto thumbnails son obligatorios' });
    }

    const newProduct = await manager.addProduct(req.body);
    res.status(201).json(newProduct);
});

router.put('/:pid', async (req, res) => {
    const productId = parseInt(req.params.pid);
    const updatedProduct = await manager.updateProduct(productId, req.body);
    
    if (!updatedProduct) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(updatedProduct);
});

router.delete('/:pid', async (req, res) => {
    const productId = parseInt(req.params.pid);
    const success = await manager.deleteProduct(productId);
    
    if (!success) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado exitosamente' });
});

module.exports = router;