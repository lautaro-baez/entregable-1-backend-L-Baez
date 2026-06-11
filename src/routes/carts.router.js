const express = require('express');
const router = express.Router();
const CartManager = require('../managers/CartManager');

const manager = new CartManager('./src/data/carts.json');

router.post('/', async (req, res) => {
    const newCart = await manager.createCart();
    res.status(201).json(newCart);
});

router.get('/:cid', async (req, res) => {
    const cartId = parseInt(req.params.cid);
    const cart = await manager.getCartById(cartId);
    
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(cart.products);
});

router.post('/:cid/product/:pid', async (req, res) => {
    const cartId = parseInt(req.params.cid);
    const productId = parseInt(req.params.pid);

    const updatedCart = await manager.addProductToCart(cartId, productId);
    
    if (!updatedCart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(updatedCart);
});

module.exports = router;