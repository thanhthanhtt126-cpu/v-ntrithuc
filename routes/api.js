const express = require('express');
const router = express.Router();
const { products } = require('../data/products');
const config = require('../data/config');
const orderStore = require('../data/orderStore');

router.get('/products', (req, res) => {
  res.json(products);
});

router.post('/orders', (req, res) => {
  const { customerName, phone, items, note, channel } = req.body;

  if (!customerName || !phone) {
    return res.status(400).json({ error: 'Vui lòng nhập họ tên và số điện thoại.' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Giỏ hàng đang trống.' });
  }

  const lineItems = [];
  let total = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.id);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, parseInt(item.qty, 10) || 1));
    const lineTotal = product.price * qty;
    total += lineTotal;
    lineItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty,
      lineTotal,
    });
  }

  if (lineItems.length === 0) {
    return res.status(400).json({ error: 'Giỏ hàng không hợp lệ.' });
  }

  const order = {
    orderCode: orderStore.generateOrderCode(),
    customerName: String(customerName).slice(0, 120),
    phone: String(phone).slice(0, 30),
    note: note ? String(note).slice(0, 300) : '',
    items: lineItems,
    total,
    createdAt: new Date().toISOString(),
    status: 'pending',
    channel: channel === 'bank' ? 'bank' : 'zalo',
  };

  orderStore.save(order);

  const qrUrl = `https://img.vietqr.io/image/${config.bank.bin}-${config.bank.accountNo}-compact2.png?amount=${total}&addInfo=${encodeURIComponent(order.orderCode)}&accountName=${encodeURIComponent(config.bank.accountName)}`;

  res.status(201).json({ order, qrUrl, bank: config.bank, zaloIntlPhone: config.contact.zaloIntlPhone });
});

module.exports = router;
