const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'orders.json');

function readAll() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return [];
  }
}

function save(order) {
  const orders = readAll();
  orders.push(order);
  fs.writeFileSync(FILE, JSON.stringify(orders, null, 2));
}

function generateOrderCode() {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VTT${stamp}${rand}`;
}

module.exports = { readAll, save, generateOrderCode };
