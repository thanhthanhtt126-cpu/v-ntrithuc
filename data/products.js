const products = [
  {
    id: 'MN-KT01',
    name: 'Bộ Mầm Non Vui Học',
    category: 'mam-non',
    categoryLabel: 'Mầm non 3-6 tuổi',
    description:
      '11 cuốn Khéo Tay & Tinh Mắt theo phương pháp Montessori — bé vừa chơi vừa học, phát triển toàn diện.',
    pages: '430 trang · Trọn bộ 11 cuốn',
    price: 149000,
    compareAtPrice: 219000,
    image: '/images/products/mn-kt01.svg',
  },
  {
    id: 'MN-TM01',
    name: 'Tìm Bóng Của Bạn',
    category: 'mam-non',
    categoryLabel: 'Mầm non 4-5 tuổi',
    description:
      'Bé luyện quan sát và nhận biết hình dạng qua trò chơi nối hình vui nhộn.',
    pages: '30 trang',
    price: 39000,
    compareAtPrice: 59000,
    image: '/images/products/mn-tm01.svg',
  },
  {
    id: 'MN-KT03',
    name: 'Tô Màu Sáng Tạo',
    category: 'mam-non',
    categoryLabel: 'Mầm non 3-6 tuổi',
    description:
      'Rèn đôi tay khéo léo và cảm nhận màu sắc qua từng nét tô đầu đời.',
    pages: '40 trang',
    price: 45000,
    compareAtPrice: 65000,
    image: '/images/products/mn-kt03.svg',
  },
  {
    id: 'TH5-TO',
    name: 'Toán Tư Duy Lớp 5',
    category: 'tieu-hoc',
    categoryLabel: 'Tiểu học · Lớp 5',
    description:
      '4 cuốn bám sát SGK Kết nối tri thức, giúp con tự tin trước kỳ thi cuối cấp.',
    pages: '160 trang · Trọn bộ',
    price: 129000,
    compareAtPrice: 189000,
    image: '/images/products/th5-to.svg',
  },
  {
    id: 'TH3-TO01',
    name: 'Toán Cơ Bản Lớp 3',
    category: 'tieu-hoc',
    categoryLabel: 'Tiểu học · Lớp 3',
    description:
      'Củng cố 4 phép tính, phân số và hình học cơ bản theo chương trình mới.',
    pages: '40 trang',
    price: 45000,
    compareAtPrice: 65000,
    image: '/images/products/th3-to01.svg',
  },
  {
    id: 'TH1-TV01',
    name: 'Tập Viết Lớp 1',
    category: 'tieu-hoc',
    categoryLabel: 'Tiểu học · Lớp 1',
    description:
      'Làm quen mặt chữ, luyện viết và chính tả — hành trang vững vàng cho năm học đầu tiên.',
    pages: '40 trang',
    price: 45000,
    compareAtPrice: 65000,
    image: '/images/products/th1-tv01.svg',
  },
  {
    id: 'CS9-TO',
    name: 'Toán 9 – Ôn Thi Vào 10',
    category: 'thcs',
    categoryLabel: 'THCS · Lớp 9',
    description:
      '5 cuốn kiến thức trọng tâm cùng 5 đề thi thử sát cấu trúc đề thi thật.',
    pages: '200 trang · Trọn bộ',
    price: 159000,
    compareAtPrice: 229000,
    image: '/images/products/cs9-to.svg',
  },
  {
    id: 'PT12-TO01',
    name: 'Luyện Đề Toán 12',
    category: 'thpt',
    categoryLabel: 'THPT · Lớp 12',
    description:
      'Bộ đề luyện thi THPT Quốc Gia theo cấu trúc mới nhất, có hướng dẫn giải chi tiết.',
    pages: '40 trang',
    price: 49000,
    compareAtPrice: 69000,
    image: '/images/products/pt12-to01.svg',
  },
];

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'mam-non', label: 'Mầm non' },
  { id: 'tieu-hoc', label: 'Tiểu học' },
  { id: 'thcs', label: 'THCS' },
  { id: 'thpt', label: 'THPT' },
];

module.exports = { products, categories };
