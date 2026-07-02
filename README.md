# Vườn Tri Thức

Website bán tài liệu học tập cho trẻ em (Mầm non → THPT). Node.js + Express + EJS, không dùng framework frontend nặng.

## Chạy local

```bash
npm install
npm run dev   # http://localhost:3000, tự reload khi sửa code
```

Có thể đổi cổng bằng biến môi trường `PORT`.

## Cấu trúc thư mục

```
server.js            Express app + route trang chủ
routes/api.js         API: GET /api/products, POST /api/orders
data/products.js      Danh sách 8 bộ tài liệu (sửa giá/mô tả tại đây)
data/config.js         Tên thương hiệu, Zalo/email/fanpage, số tài khoản ngân hàng
data/orderStore.js     Lưu đơn hàng vào data/orders.json (không commit lên git)
views/                Template EJS (trang chủ + các section)
public/                CSS, JS, ảnh minh họa sản phẩm (SVG placeholder)
ecosystem.config.js    Cấu hình chạy bằng PM2 khi lên production
deploy/nginx.conf.sample  Mẫu cấu hình Nginx reverse proxy
```

Ảnh sản phẩm hiện là minh họa SVG tạm — thay bằng ảnh thật trong `public/images/products/`
và cập nhật đường dẫn `image` trong `data/products.js` khi có ảnh thật.

## Deploy lên Hostinger VPS

### 1. Chuẩn bị VPS lần đầu (SSH vào VPS)

```bash
# Cài Node.js LTS (qua NodeSource) — Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs nginx git

# Cài PM2 (quản lý tiến trình Node chạy nền, tự khởi động lại khi crash/reboot)
sudo npm install -g pm2
```

### 2. Clone code và cài đặt

```bash
cd /var/www
sudo git clone https://github.com/thanhthanhtt126-cpu/v-ntrithuc.git vuon-tri-thuc
cd vuon-tri-thuc
sudo npm install --omit=dev
```

### 3. Chạy bằng PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup   # copy và chạy lệnh nó in ra để PM2 tự chạy lại khi VPS reboot
```

Website lúc này chạy nội bộ ở `http://127.0.0.1:3000`.

### 4. Cấu hình Nginx làm reverse proxy (để dùng domain + cổng 80/443)

```bash
sudo cp deploy/nginx.conf.sample /etc/nginx/sites-available/vuon-tri-thuc
sudo nano /etc/nginx/sites-available/vuon-tri-thuc   # sửa yourdomain.com thành domain thật
sudo ln -s /etc/nginx/sites-available/vuon-tri-thuc /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Trỏ domain về VPS + bật HTTPS

- Vào Hostinger hPanel → DNS Zone của domain → thêm bản ghi `A` trỏ về IP của VPS.
- Sau khi DNS trỏ đúng, cài SSL miễn phí bằng Certbot:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### 6. Cập nhật code sau này

```bash
cd /var/www/vuon-tri-thuc
git pull
npm install --omit=dev
pm2 restart vuon-tri-thuc
```

## Ghi chú

- Đơn hàng lưu vào `data/orders.json` trên VPS — nên backup định kỳ file này.
- Mã QR chuyển khoản được tạo động qua [VietQR](https://vietqr.io) dựa trên `data/config.js`, không cần ảnh QR tĩnh.
