const express = require('express');
const path = require('path');

const apiRouter = require('./routes/api');
const config = require('./data/config');
const { products, categories } = require('./data/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.render('index', {
    brand: config.brand,
    contact: config.contact,
    products,
    categories,
    year: new Date().getFullYear(),
  });
});

app.use((req, res) => {
  res.status(404).send('Không tìm thấy trang.');
});

app.listen(PORT, () => {
  console.log(`Vườn Tri Thức đang chạy tại http://localhost:${PORT}`);
});
