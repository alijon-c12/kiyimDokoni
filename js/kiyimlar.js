/**
 * KIYIM DO'KONI - Main Application Script
 * Features: 56 Products, Reliable Image Fallbacks, No-Shift Like Toggles, Dynamic Category/Menu Filtering,
 * Product Detail Modal with Comments & Rating, Cart Drawer, Add-to-Cart Modal, Checkout Modal, Order Confirmation Modal.
 */

const CART_KEY = 'kd_cart';
const LIKES_KEY = 'kd_likes';
const REVIEWS_KEY = 'kd_custom_reviews';

// Guaranteed image fallback URL
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80';

// --- 56 PRODUCTS DATASET ---
const INITIAL_PRODUCTS = [
  {
    id: "prod_1",
    name: "Midnight Black Hoodie",
    category: "Streetwear",
    tag: "Erkaklar",
    price: 45,
    oldPrice: 60,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 4.9,
    reviewsCount: 18,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80",
    description: "Premium tabiiy paxtadan tikilgan, erkin kesimdagi zamonaviy qora hudi. Sovuq kunlarda issiq va qulay saqlaydi. Yuvilganda rangini yo'qotmaydi.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Kulrang", hex: "#6b7280" }],
    comments: [
      { id: "c1", name: "Anvar Karimov", rating: 5, date: "2026-08-10", text: "Matosi judayam sifatli ekan, kiyganda juda qulay!" },
      { id: "c2", name: "Sardorbek", rating: 5, date: "2026-08-12", text: "O'lchami aynan tushdi, tez yetkazib berishdi." }
    ]
  },
  {
    id: "prod_2",
    name: "Classic Indigo Denim Jacket",
    category: "Outerwear",
    tag: "Ayollar",
    price: 75,
    oldPrice: 95,
    isNew: false,
    isSale: true,
    discount: 21,
    rating: 4.8,
    reviewsCount: 24,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80",
    description: "Mustahkam denim matoli, kundalik va zamonaviy uslubdagi kurtka. Har qanday libos bilan mos tushadi.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Indigo Ko'k", hex: "#1e3a8a" }, { name: "Ochiq ko'k", hex: "#60a5fa" }],
    comments: [
      { id: "c3", name: "Malika Rasulova", rating: 5, date: "2026-08-05", text: "Klassik kurtka, har bir qizning garderobida bo'lishi kerak!" }
    ]
  },
  {
    id: "prod_3",
    name: "Essential White Cotton Tee",
    category: "Essentials",
    tag: "Erkaklar",
    price: 20,
    oldPrice: 28,
    isNew: true,
    isSale: true,
    discount: 28,
    rating: 4.7,
    reviewsCount: 12,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80",
    description: "Tanaga yoqimli, nafas oluvchi 100% paxtadan tayyorlangan beg'ubor oq futbolka. Yoz uchun eng zo'r tanlov.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Beg'ubor Oq", hex: "#ffffff" }, { name: "Och Kulrang", hex: "#e5e7eb" }],
    comments: [
      { id: "c4", name: "Jasur", rating: 4, date: "2026-08-01", text: "Yaxshi futbolka, tanaga juda qulay." }
    ]
  },
  {
    id: "prod_4",
    name: "Urban Slim Trouser",
    category: "Bottoms",
    tag: "Erkaklar",
    price: 58,
    oldPrice: 58,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.6,
    reviewsCount: 9,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80",
    description: "Qulay va zamonaviy bezakli, yengil, lekin mustahkam ishxona va shahar kiyimi uchun mos shim.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "To'q Kulrang", hex: "#374151" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_5",
    name: "City Runner Sneakers",
    category: "Footwear",
    tag: "Poyabzal",
    price: 90,
    oldPrice: 120,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 5.0,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    description: "Ultra-yengil krossovka, yumshoq taglik va maksimal qulaylik. Yugurish va shahar bo'ylab yurish uchun ideal.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: [{ name: "Qizil-Oq", hex: "#ef4444" }, { name: "Qora", hex: "#111827" }],
    comments: [
      { id: "c5", name: "Davronbek", rating: 5, date: "2026-08-08", text: "Tagligi yumshoqqina, yurishga super!" }
    ]
  },
  {
    id: "prod_6",
    name: "Minimal Everyday Leather Bag",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 68,
    oldPrice: 68,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.9,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80",
    description: "Tabiiy charmdan tayyorlangan bejirim va sig'imli ayollar sumkasi. Har kunlik buyumlaringiz bemalol sig'adi.",
    sizes: ["Standart"],
    colors: [{ name: "Jigar rang", hex: "#78350f" }, { name: "Qora", hex: "#111827" }],
    comments: [
      { id: "c6", name: "Shahnoza", rating: 5, date: "2026-08-09", text: "Sumka rasmdagidan ham chiroyli ekan!" }
    ]
  },
  {
    id: "prod_7",
    name: "Oversized Pastel Pink Sweater",
    category: "Sweaters",
    tag: "Ayollar",
    price: 52,
    oldPrice: 68,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.8,
    reviewsCount: 15,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format&fit=crop&q=80",
    description: "Yumshoq jun matoli pastel pushti sviter. Kuz va qish mavsumlariga issiqlik va nafislik bag'ishlaydi.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Pastel Pushti", hex: "#f472b6" }, { name: "Krem", hex: "#fef3c7" }],
    comments: []
  },
  {
    id: "prod_8",
    name: "Vintage Leather Biker Jacket",
    category: "Outerwear",
    tag: "Erkaklar",
    price: 140,
    oldPrice: 180,
    isNew: false,
    isSale: true,
    discount: 22,
    rating: 4.9,
    reviewsCount: 50,
    image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&auto=format&fit=crop&q=80",
    description: "Haqiqiy charmsifat charm kurtka. Vintaj uslubida ishlangan bayker kurtkasi erkaklar uchun o'zgacha salobat beradi.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [{ name: "To'q Qora", hex: "#000000" }, { name: "To'q Jigar", hex: "#451a03" }],
    comments: [
      { id: "c7", name: "Bobur Vaxobov", rating: 5, date: "2026-08-11", text: "Vau, aynan izlagan leather jacket! Sifatiga gap yo'q." }
    ]
  },
  {
    id: "prod_9",
    name: "Elegant Silk Evening Dress",
    category: "Dresses",
    tag: "Ayollar",
    price: 115,
    oldPrice: 150,
    isNew: true,
    isSale: true,
    discount: 23,
    rating: 5.0,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80",
    description: "Tabiiy ipakdan tikilgan hashamatli oqshom ko'ylagi. Ayniqsa to'ylar va bayram tadbirlari uchun juda munosib.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Zumrad Yashil", hex: "#047857" }, { name: "Qizil", hex: "#dc2626" }],
    comments: []
  },
  {
    id: "prod_10",
    name: "Active Performance Joggers",
    category: "Sport",
    tag: "Erkaklar",
    price: 38,
    oldPrice: 38,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.5,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&auto=format&fit=crop&q=80",
    description: "Elastik va sport bilan shug'ullanish uchun qulay matoli shim. Cho'ntaklari molniyali va xavfsiz.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Kulrang", hex: "#4b5563" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_11",
    name: "Summer Floral Linen Shirt",
    category: "Shirts",
    tag: "Erkaklar",
    price: 34,
    oldPrice: 45,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.6,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
    description: "Zulmat va issiq kunda salqin tutuvchi zig'ir (linen) matoli qisqa yengli ko'ylak. Yozgi ta'til uchun ayni bop.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Gulli Oq", hex: "#f3f4f6" }, { name: "Dengiz ko'k", hex: "#0284c7" }],
    comments: []
  },
  {
    id: "prod_12",
    name: "Cozy Knit Cardigan",
    category: "Sweaters",
    tag: "Ayollar",
    price: 62,
    oldPrice: 62,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format&fit=crop&q=80",
    description: "Tugmali yumshoq kardigan. Salqin oqshomlarda va ofisda kiyish uchun qulay hamda bejirim.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Sut rang", hex: "#fef3c7" }, { name: "Jigar rang", hex: "#92400e" }],
    comments: []
  },
  {
    id: "prod_13",
    name: "Waterproof Winter Parka",
    category: "Outerwear",
    tag: "Erkaklar",
    price: 160,
    oldPrice: 210,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.9,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80",
    description: "Suv va shamol o'tkazmaydigan qishki alyaska parka kurtka. Qalin mo'ynali va ko'plab cho'ntaklarga ega.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [{ name: "Xaki Yashil", hex: "#3f6212" }, { name: "Qora", hex: "#111827" }],
    comments: [
      { id: "c8", name: "Sherzod", rating: 5, date: "2026-08-04", text: "-20 daraja sovuqda ham judayam issiq saqladi!" }
    ]
  },
  {
    id: "prod_14",
    name: "Retro Polarized Sunglasses",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 25,
    oldPrice: 35,
    isNew: true,
    isSale: true,
    discount: 28,
    rating: 4.8,
    reviewsCount: 17,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
    description: "UV400 quyoshdan himoyalovchi polarizatsiyalangan retro uslubdagi zamonaviy ko'zoynak.",
    sizes: ["Standart"],
    colors: [{ name: "Oltin/Qora", hex: "#fbbf24" }, { name: "Kumush", hex: "#9ca3af" }],
    comments: []
  },
  {
    id: "prod_15",
    name: "Classic Formal Suit Blazer",
    category: "Suits",
    tag: "Erkaklar",
    price: 130,
    oldPrice: 130,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.9,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80",
    description: "Rasmiy uchrashuvlar va tadbirlar uchun italyancha bichimdagi kostyum nimcha va pjak to'plami.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "To'q Ko'k", hex: "#1e3a8a" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_16",
    name: "Casual Denim Skirt",
    category: "Skirts",
    tag: "Ayollar",
    price: 42,
    oldPrice: 55,
    isNew: false,
    isSale: true,
    discount: 23,
    rating: 4.6,
    reviewsCount: 11,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format&fit=crop&q=80",
    description: "Tugmali qulay va zamonaviy jinsi yubka. Futbolka hamda krossovkalar bilan juda yarashadi.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Jinsi ko'k", hex: "#2563eb" }],
    comments: []
  },
  {
    id: "prod_17",
    name: "Athletic Training Compression Tee",
    category: "Sport",
    tag: "Erkaklar",
    price: 28,
    oldPrice: 28,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 8,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=80",
    description: "Mushaklarni tutib turuvchi, ter chiqaruvchi kompressiya funksiyali sport futbolkasi.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Kulrang", hex: "#4b5563" }],
    comments: []
  },
  {
    id: "prod_18",
    name: "Kids Colorful Cotton Hoodie",
    category: "Kids",
    tag: "Bolalar",
    price: 32,
    oldPrice: 40,
    isNew: true,
    isSale: true,
    discount: 20,
    rating: 4.9,
    reviewsCount: 16,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop&q=80",
    description: "Bolalar uchun yorqin va gipoallergen paxtadan tikilgan kapushonli hudi.",
    sizes: ["3-4 yosh", "5-6 yosh", "7-8 yosh", "9-10 yosh"],
    colors: [{ name: "Sariq", hex: "#eab308" }, { name: "Moviy", hex: "#38bdf8" }],
    comments: [
      { id: "c9", name: "Nigora", rating: 5, date: "2026-08-07", text: "O'g'limga juda yoqdi, yuvganda rangi o'chmadi." }
    ]
  },
  {
    id: "prod_19",
    name: "Luxury Gold Analog Watch",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 185,
    oldPrice: 250,
    isNew: true,
    isSale: true,
    discount: 26,
    rating: 5.0,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
    description: "Zanglamaydigan po'lat va oltin suvi yuritilgan suvga chidamli premium qo'l soati.",
    sizes: ["Standart"],
    colors: [{ name: "Oltin", hex: "#d97706" }, { name: "Kumush", hex: "#9ca3af" }],
    comments: [
      { id: "c10", name: "Javohir", rating: 5, date: "2026-08-11", text: "Sovg'a uchun olgandim, juda sifatli va chiroyli korinadi." }
    ]
  },
  {
    id: "prod_20",
    name: "High-Top Canvas Sneakers",
    category: "Footwear",
    tag: "Poyabzal",
    price: 55,
    oldPrice: 55,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 33,
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&auto=format&fit=crop&q=80",
    description: "Klassik baland konvers uslubidagi kedalar. Yoshlar va streetwear shinavandalari uchun universal poyabzal.",
    sizes: ["38", "39", "40", "41", "42", "43"],
    colors: [{ name: "Qora", hex: "#000000" }, { name: "Oq", hex: "#ffffff" }],
    comments: []
  },
  {
    id: "prod_21",
    name: "Wool Blend Trench Coat",
    category: "Outerwear",
    tag: "Ayollar",
    price: 175,
    oldPrice: 220,
    isNew: true,
    isSale: true,
    discount: 20,
    rating: 4.9,
    reviewsCount: 27,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&auto=format&fit=crop&q=80",
    description: "Kuzgi va bahorgi elegant trench palto. Kamari va keng yoqasi bilan ayollarga o'zgacha latofat baxsh etadi.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Krem Bej", hex: "#d97706" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_22",
    name: "Breathable Running Shorts",
    category: "Sport",
    tag: "Erkaklar",
    price: 24,
    oldPrice: 32,
    isNew: false,
    isSale: true,
    discount: 25,
    rating: 4.5,
    reviewsCount: 10,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&auto=format&fit=crop&q=80",
    description: "Ichki astarli yengil shurtik. Fitnes va yugurish mashg'ulotlarida harakatni cheklamaydi.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Ko'k", hex: "#2563eb" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_23",
    name: "Chic Pleated Midi Dress",
    category: "Dresses",
    tag: "Ayollar",
    price: 78,
    oldPrice: 78,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviewsCount: 21,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80",
    description: "Plisse etakli, bel qismi rezinkali nafis midi ko'ylak. Kundalik hamda romantik uchrashuvlar uchun mos.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Firuza", hex: "#0d9488" }, { name: "Pushti", hex: "#ec4899" }],
    comments: []
  },
  {
    id: "prod_24",
    name: "Vintage Graphic Streetwear Tee",
    category: "Streetwear",
    tag: "Erkaklar",
    price: 26,
    oldPrice: 35,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 4.7,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80",
    description: "Vintaj priktli oversayz futbolka. Ko'cha modasi va erkin uslubni xush ko'ruvchilar uchun.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [{ name: "To'q Kulrang", hex: "#374151" }, { name: "Oq", hex: "#ffffff" }],
    comments: []
  },
  {
    id: "prod_25",
    name: "Kids Winter Puffer Jacket",
    category: "Kids",
    tag: "Bolalar",
    price: 65,
    oldPrice: 85,
    isNew: false,
    isSale: true,
    discount: 23,
    rating: 4.9,
    reviewsCount: 28,
    image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&auto=format&fit=crop&q=80",
    description: "Qalin sintepon to'ldirilgan bolalar qishki kurtkasi. Shamol va qordan ishonchli himoya qiladi.",
    sizes: ["4 yosh", "6 yosh", "8 yosh", "10 yosh"],
    colors: [{ name: "Qizil", hex: "#ef4444" }, { name: "To'q Ko'k", hex: "#1e3a8a" }],
    comments: []
  },
  {
    id: "prod_26",
    name: "Leather Crossbody Belt Bag",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 48,
    oldPrice: 48,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.6,
    reviewsCount: 13,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80",
    description: "Belga va yelka osha taqiladigan ixcham charm krossbodi sumkacha. Telefon va hujjatingiz har doim yoningizda.",
    sizes: ["Standart"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Jigar rang", hex: "#78350f" }],
    comments: []
  },
  {
    id: "prod_27",
    name: "Tailored Chino Trousers",
    category: "Bottoms",
    tag: "Erkaklar",
    price: 54,
    oldPrice: 70,
    isNew: false,
    isSale: true,
    discount: 22,
    rating: 4.7,
    reviewsCount: 16,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop&q=80",
    description: "Paxtali chinos shimi. Smart-casual uslubida ishxona va dam olish kunlarida kiyish uchun qulay.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Bej", hex: "#d97706" }, { name: "To'q ko'k", hex: "#1e3a8a" }],
    comments: []
  },
  {
    id: "prod_28",
    name: "Soft Cashmere Beanie",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 22,
    oldPrice: 30,
    isNew: true,
    isSale: true,
    discount: 26,
    rating: 4.8,
    reviewsCount: 25,
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&auto=format&fit=crop&q=80",
    description: "Yumshoq kashmir va jun aralashmasidan to'qilgan issiq qishki shapka.",
    sizes: ["Standart"],
    colors: [{ name: "Kulrang", hex: "#6b7280" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_29",
    name: "Bohemian Maxi Summer Dress",
    category: "Dresses",
    tag: "Ayollar",
    price: 84,
    oldPrice: 84,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.9,
    reviewsCount: 34,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&auto=format&fit=crop&q=80",
    description: "Uzun bohem uslubidagi yozgi sarafan ko'ylak. Dengiz bo'yida va issiq yoz kunlarida o'zingizni erkin his qiling.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Oq-Gulli", hex: "#f3f4f6" }],
    comments: []
  },
  {
    id: "prod_30",
    name: "Slip-On Suede Loafers",
    category: "Footwear",
    tag: "Poyabzal",
    price: 88,
    oldPrice: 110,
    isNew: false,
    isSale: true,
    discount: 20,
    rating: 4.8,
    reviewsCount: 20,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format&fit=crop&q=80",
    description: "Zamsh (suede) matoli lofer poyabzal. Ip va bog'ichlarsiz, kiyish juda oson hamda qulay.",
    sizes: ["40", "41", "42", "43", "44"],
    colors: [{ name: "Jigar rang", hex: "#78350f" }, { name: "Ko'k", hex: "#1e3a8a" }],
    comments: []
  },
  {
    id: "prod_31",
    name: "Padded Tactical Vest",
    category: "Streetwear",
    tag: "Erkaklar",
    price: 68,
    oldPrice: 68,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.6,
    reviewsCount: 12,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80",
    description: "Ko'cha modasi taktik jilet nimchasi. Bir nechta funksional cho'ntaklarga va baquvvat zamoklarga ega.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Xaki", hex: "#3f6212" }],
    comments: []
  },
  {
    id: "prod_32",
    name: "Women's High-Waist Yoga Pants",
    category: "Sport",
    tag: "Ayollar",
    price: 36,
    oldPrice: 48,
    isNew: false,
    isSale: true,
    discount: 25,
    rating: 4.9,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&auto=format&fit=crop&q=80",
    description: "Baland belli, qomatni chiroyli ko'rsatuvchi fitnes va yoga taytsisi. Shaffof emas, cho'ziluvchan.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Siyohrang", hex: "#6b21a8" }],
    comments: []
  },
  {
    id: "prod_33",
    name: "Classic Oxford Button-Down Shirt",
    category: "Shirts",
    tag: "Erkaklar",
    price: 49,
    oldPrice: 65,
    isNew: false,
    isSale: true,
    discount: 24,
    rating: 4.8,
    reviewsCount: 23,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80",
    description: "Oksford paxtasidan tikilgan qattiq yoqali klassik erlar ko'ylagi. Ishxona va uchrashuvlar uchun zarur.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Ochiq ko'k", hex: "#60a5fa" }, { name: "Oq", hex: "#ffffff" }],
    comments: []
  },
  {
    id: "prod_34",
    name: "Kids Casual Denim Overalls",
    category: "Kids",
    tag: "Bolalar",
    price: 39,
    oldPrice: 39,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 15,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80",
    description: "Bolalar jinsi kombinezoni. O'ynash va harakatlanish uchun juda chidamli va qulay.",
    sizes: ["2-3 yosh", "4-5 yosh", "6-7 yosh"],
    colors: [{ name: "Jinsi ko'k", hex: "#2563eb" }],
    comments: []
  },
  {
    id: "prod_35",
    name: "Chunky Platform Sneakers",
    category: "Footwear",
    tag: "Poyabzal",
    price: 95,
    oldPrice: 130,
    isNew: true,
    isSale: true,
    discount: 27,
    rating: 4.9,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
    description: "Baland taglikli massiv zamonaviy ayollar krossovkasi. Boy bo'y ko'rsatadi va uslub beradi.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: [{ name: "Oq-Bej", hex: "#fef3c7" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_36",
    name: "Minimalist Sterling Silver Ring",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 30,
    oldPrice: 30,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviewsCount: 18,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
    description: "925 probali sof kumush uzuk. Sodda va nafis dizaynda.",
    sizes: ["16", "17", "18", "19"],
    colors: [{ name: "Kumush", hex: "#9ca3af" }],
    comments: []
  },
  {
    id: "prod_37",
    name: "Windproof Running Jacket",
    category: "Sport",
    tag: "Erkaklar",
    price: 72,
    oldPrice: 90,
    isNew: true,
    isSale: true,
    discount: 20,
    rating: 4.6,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1483721074892-4a8580712694?w=600&auto=format&fit=crop&q=80",
    description: "Yengil shamolga va yomg'irga chidamli vetrovka kurtka. Kechki yugurishlar uchun nur qaytaruvchi chiziqlarga ega.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Sariq/Qora", hex: "#eab308" }],
    comments: []
  },
  {
    id: "prod_38",
    name: "Satin Silk Pajama Set",
    category: "Sleepwear",
    tag: "Ayollar",
    price: 59,
    oldPrice: 75,
    isNew: true,
    isSale: true,
    discount: 21,
    rating: 5.0,
    reviewsCount: 30,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    description: "Satin ipak uy pijamasi to'plami. Tunda rohatlanib uxlash va uyda bejirim ko'rinish uchun.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Qizil Borodoviy", hex: "#881337" }, { name: "Oq", hex: "#ffffff" }],
    comments: []
  },
  {
    id: "prod_39",
    name: "Cargo Pocket Utility Pants",
    category: "Streetwear",
    tag: "Erkaklar",
    price: 62,
    oldPrice: 62,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 26,
    image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=600&auto=format&fit=crop&q=80",
    description: "Yon cho'ntakli kargo shimi. Keng va erkin bichimda, ko'cha uslubi uchun ajoyib.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [{ name: "Xaki", hex: "#3f6212" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_40",
    name: "Kids Cotton Pyjama Set",
    category: "Kids",
    tag: "Bolalar",
    price: 25,
    oldPrice: 32,
    isNew: false,
    isSale: true,
    discount: 22,
    rating: 4.8,
    reviewsCount: 12,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80",
    description: "Tabiiy yumshoq paxtali bolalar uy pijamasi. Bola terisiga mutlaqo zararsiz.",
    sizes: ["2 yosh", "4 yosh", "6 yosh", "8 yosh"],
    colors: [{ name: "Moviy", hex: "#38bdf8" }],
    comments: []
  },
  {
    id: "prod_41",
    name: "Genuine Leather Dress Shoes",
    category: "Footwear",
    tag: "Poyabzal",
    price: 110,
    oldPrice: 145,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.9,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80",
    description: "Erkaklar uchun rasmiy klassik charm poyabzal. Kostyum-shimlar va to'ylar uchun juda mos.",
    sizes: ["39", "40", "41", "42", "43"],
    colors: [{ name: "Qora", hex: "#000000" }, { name: "Jigar rang", hex: "#78350f" }],
    comments: []
  },
  {
    id: "prod_42",
    name: "Women's Cropped Puffer Vest",
    category: "Outerwear",
    tag: "Ayollar",
    price: 55,
    oldPrice: 55,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 17,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    description: "Kalta bichimli issiq shishirilgan nimcha (vest). Hudi va sviterlar ustidan kiyishga zamonaviy.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Oq-Sut rang", hex: "#fef3c7" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_43",
    name: "Striped Nautical Long-Sleeve Shirt",
    category: "Essentials",
    tag: "Erkaklar",
    price: 35,
    oldPrice: 35,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.6,
    reviewsCount: 13,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80",
    description: "Chiziqli dengizchi uslubidagi uzoq yengli ko'fta. Fransuzcha uslub va yuqori paxta miqdori.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Oq/To'q ko'k", hex: "#1e3a8a" }],
    comments: []
  },
  {
    id: "prod_44",
    name: "Premium Leather Wallet & Belt Set",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 45,
    oldPrice: 60,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 4.9,
    reviewsCount: 36,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80",
    description: "Charm hamyon va kamar sovg'a to'plami. Erkaklar uchun ajoyib va foydali hadya.",
    sizes: ["Standart"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Jigar rang", hex: "#78350f" }],
    comments: []
  },
  {
    id: "prod_45",
    name: "Oversized Wool Cable Knit Sweater",
    category: "Sweaters",
    tag: "Ayollar",
    price: 82,
    oldPrice: 82,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80",
    description: "Qalin to'qilgan oversayz jun sviter. Qish mavsumining eng shinam libosi.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Qaymoq rang", hex: "#fef3c7" }, { name: "Zaytun", hex: "#3f6212" }],
    comments: []
  },
  {
    id: "prod_46",
    name: "Kids Sport Sneakers",
    category: "Kids",
    tag: "Bolalar",
    price: 42,
    oldPrice: 55,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.7,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&auto=format&fit=crop&q=80",
    description: "Bolalar uchun yengil va yorituvchi taglikli qulay sport krossovkasi.",
    sizes: ["28", "30", "32", "34"],
    colors: [{ name: "Ko'k/Qizil", hex: "#2563eb" }],
    comments: []
  },
  {
    id: "prod_47",
    name: "Classic Aviator Sunglasses",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 29,
    oldPrice: 40,
    isNew: false,
    isSale: true,
    discount: 27,
    rating: 4.8,
    reviewsCount: 27,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
    description: "Aviator dizaynidagi klassik erkaklar va ayollar quyosh ko'zoynagi.",
    sizes: ["Standart"],
    colors: [{ name: "Oltin", hex: "#d97706" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_48",
    name: "Slim Fit Business Suit Trousers",
    category: "Suits",
    tag: "Erkaklar",
    price: 65,
    oldPrice: 65,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.7,
    reviewsCount: 15,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80",
    description: "Rasmiy ishxona va pjaklar bilan kiyiluvchi Slim Fit tikilgan matoli shim.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "To'q kulrang", hex: "#374151" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_49",
    name: "Velvet Party Cocktail Dress",
    category: "Dresses",
    tag: "Ayollar",
    price: 98,
    oldPrice: 130,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 4.9,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80",
    description: "Baxmal matosidan tayyorlangan zamonaviy kokteyl ko'ylak. Bazmlarning malikasi bo'ling.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "To'q Qizil", hex: "#991b1b" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_50",
    name: "Waterproof Hiking Trail Boots",
    category: "Footwear",
    tag: "Poyabzal",
    price: 125,
    oldPrice: 125,
    isNew: true,
    isSale: false,
    discount: 0,
    rating: 5.0,
    reviewsCount: 48,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    description: "Tog'da yurish va sayohatlar uchun mo'ljallangan suv o'tkazmaydigan baquvvat etik-botinka.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Jigar rang", hex: "#78350f" }, { name: "Xaki", hex: "#3f6212" }],
    comments: []
  },
  {
    id: "prod_51",
    name: "Thermal Base Layer Top",
    category: "Sport",
    tag: "Erkaklar",
    price: 32,
    oldPrice: 32,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.6,
    reviewsCount: 10,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=80",
    description: "Qishki sport va tog'da chang'i uchish uchun issiq saqlovchi termobellar ko'ftasi.",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_52",
    name: "Faux Fur Winter Coat",
    category: "Outerwear",
    tag: "Ayollar",
    price: 145,
    oldPrice: 190,
    isNew: true,
    isSale: true,
    discount: 24,
    rating: 4.9,
    reviewsCount: 33,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&auto=format&fit=crop&q=80",
    description: "Sun'iy mo'ynali yumshoq va juda qulay qishki shuba palto.",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Oq sut rang", hex: "#fef3c7" }],
    comments: []
  },
  {
    id: "prod_53",
    name: "Kids Cute Patterned Raincoat",
    category: "Kids",
    tag: "Bolalar",
    price: 35,
    oldPrice: 35,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop&q=80",
    description: "Bolalar uchun yoqimli rasmli yomg'ir ko'ftasi (plashch). Yomg'irli kunlarda bolani quruq tutadi.",
    sizes: ["3 yosh", "5 yosh", "7 yosh"],
    colors: [{ name: "Sariq", hex: "#eab308" }],
    comments: []
  },
  {
    id: "prod_54",
    name: "Urban Canvas Backpack",
    category: "Accessories",
    tag: "Aksessuarlar",
    price: 52,
    oldPrice: 70,
    isNew: true,
    isSale: true,
    discount: 25,
    rating: 4.7,
    reviewsCount: 28,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80",
    description: "Noutbuk bo'linmali mustahkam brezent ryukzak sumka. O'qish va sayohat uchun ideal.",
    sizes: ["Standart"],
    colors: [{ name: "Kulrang", hex: "#4b5563" }, { name: "Qora", hex: "#111827" }],
    comments: []
  },
  {
    id: "prod_55",
    name: "Women's Ankle Strap Heels",
    category: "Footwear",
    tag: "Poyabzal",
    price: 76,
    oldPrice: 76,
    isNew: false,
    isSale: false,
    discount: 0,
    rating: 4.8,
    reviewsCount: 24,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
    description: "Baland poshnali va to'pig'ida tasmasi bor bejirim ayollar bayram poyabzali.",
    sizes: ["36", "37", "38", "39"],
    colors: [{ name: "Qora", hex: "#111827" }, { name: "Oltin", hex: "#d97706" }],
    comments: []
  },
  {
    id: "prod_56",
    name: "Heavyweight Graphic Hoodie",
    category: "Streetwear",
    tag: "Erkaklar",
    price: 58,
    oldPrice: 75,
    isNew: true,
    isSale: true,
    discount: 22,
    rating: 4.9,
    reviewsCount: 37,
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&auto=format&fit=crop&q=80",
    description: "Qalin 400gsm paxtali, orqasida katta grafik prit bo'lgan oversayz zamonaviy hudi.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [{ name: "Qora", hex: "#000000" }],
    comments: []
  }
];

// --- APP STATE ---
let products = [];
let activeTab = 'home'; // 'home', 'catalog', 'yangi', 'aksiya'
let activeCategory = 'Barchasi';
let searchQuery = '';
let sortBy = 'default';
let selectedProduct = null;
let currentDetailSize = null;
let currentDetailColor = null;
let newCommentRating = 5;

// DOM Elements
const cartCountEl = document.getElementById('cartCount');
const likeCountEl = document.getElementById('likeCount');
const cartPanel = document.getElementById('cartPanel');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const closeCartBtn = document.getElementById('closeCart');
const cartToggleBtn = document.querySelector('.cart-btn');
const logoutBtn = document.getElementById('logoutBtn');
const productsGrid = document.getElementById('productsGrid');
const resultCountEl = document.getElementById('resultCount');
const navLinks = document.querySelectorAll('.nav-links a');
const categoryPillsContainer = document.getElementById('categoryPills');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const heroSection = document.getElementById('heroSection');
const catalogTitleEl = document.getElementById('catalogTitle');

// Modals
const productDetailModal = document.getElementById('productDetailModal');
const cartNotificationModal = document.getElementById('cartNotificationModal');
const checkoutModal = document.getElementById('checkoutModal');
const orderSuccessModal = document.getElementById('orderSuccessModal');

// --- HELPER FUNCTIONS ---
function triggerLoading(element, duration = 300) {
  if (!element || element.classList.contains('loading-state')) return;
  const isLikeBtn = element.classList.contains('like-btn');
  element.classList.add('loading-state');

  // Do NOT disable like button to prevent browser dropping :hover layout state on click
  if (!isLikeBtn && (element.tagName === 'BUTTON' || element.tagName === 'INPUT')) {
    element.disabled = true;
  }

  setTimeout(() => {
    element.classList.remove('loading-state');
    if (!isLikeBtn && (element.tagName === 'BUTTON' || element.tagName === 'INPUT')) {
      element.disabled = false;
    }
  }, duration);
}

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function getLikes() {
  try { return JSON.parse(localStorage.getItem(LIKES_KEY) || '[]'); } catch { return []; }
}
function saveLikes(likes) { localStorage.setItem(LIKES_KEY, JSON.stringify(likes)); }

function getCustomReviews() {
  try { return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}'); } catch { return {}; }
}
function saveCustomReviews(reviewsMap) { localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviewsMap)); }

function formatCurrency(val) { return `$${Number(val).toFixed(2)}`; }

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? '★' : '';
  const emptyStars = 5 - Math.ceil(rating);
  return '★'.repeat(fullStars) + half + '☆'.repeat(emptyStars);
}

// Load dataset and merge stored user reviews
function loadProducts() {
  const customReviews = getCustomReviews();
  products = INITIAL_PRODUCTS.map(p => {
    const extraComments = customReviews[p.id] || [];
    const allComments = [...p.comments, ...extraComments];
    let avgRating = p.rating;
    if (allComments.length > 0) {
      const sum = allComments.reduce((acc, c) => acc + Number(c.rating), 0);
      avgRating = Number((sum / allComments.length).toFixed(1));
    }
    return {
      ...p,
      comments: allComments,
      rating: avgRating,
      reviewsCount: allComments.length
    };
  });
}

// --- CART & LIKES UI UPDATES ---
function updateHeaderCounters() {
  const cart = getCart();
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const likes = getLikes();

  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (likeCountEl) likeCountEl.textContent = likes.length;
}

function updateCartDrawerUI() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (cartTotalEl) cartTotalEl.textContent = formatCurrency(total);

  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart-view">
        <span class="empty-icon">🛒</span>
        <p>Savatda mahsulotlar yo'q</p>
        <button type="button" class="secondary-btn" id="startShoppingBtn">Xaridni boshlash</button>
      </div>
    `;
    document.getElementById('startShoppingBtn')?.addEventListener('click', () => {
      toggleCartPanel(false);
      setNavTab('catalog');
    });
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item-row" data-id="${item.id}" data-size="${item.size || ''}" data-color="${item.color || ''}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';" />
      <div class="cart-item-details">
        <strong class="cart-item-title">${item.name}</strong>
        <div class="cart-item-meta">
          ${item.size ? `<span class="cart-badge">O'lcham: ${item.size}</span>` : ''}
          ${item.color ? `<span class="cart-badge">Rang: ${item.color}</span>` : ''}
        </div>
        <span class="cart-item-price">${formatCurrency(item.price)} x ${item.qty} = <strong>${formatCurrency(item.price * item.qty)}</strong></span>
        <div class="cart-item-qty-actions">
          <button class="qty-btn" data-action="dec" type="button">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-action="inc" type="button">+</button>
          <button class="remove-cart-item" data-action="del" type="button">Olib tashlash</button>
        </div>
      </div>
    </div>
  `).join('');

  // Bind Qty buttons inside cart drawer
  cartItemsEl.querySelectorAll('.qty-btn, .remove-cart-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.cart-item-row');
      const id = row.dataset.id;
      const size = row.dataset.size;
      const color = row.dataset.color;
      const action = btn.dataset.action;

      let cartData = getCart();
      const targetIndex = cartData.findIndex(i => i.id === id && (i.size || '') === size && (i.color || '') === color);
      if (targetIndex === -1) return;

      if (action === 'inc') cartData[targetIndex].qty += 1;
      else if (action === 'dec') cartData[targetIndex].qty -= 1;
      else if (action === 'del') cartData.splice(targetIndex, 1);

      cartData = cartData.filter(i => i.qty > 0);
      saveCart(cartData);
      updateHeaderCounters();
      updateCartDrawerUI();
    });
  });
}

function toggleCartPanel(show) {
  if (!cartPanel) return;
  cartPanel.classList.toggle('open', show);
  cartPanel.setAttribute('aria-hidden', String(!show));
}

// --- FILTER & NAVIGATION LOGIC ---
function setNavTab(tabName) {
  activeTab = tabName;
  navLinks.forEach(link => {
    if (link.dataset.target === tabName) link.classList.add('active');
    else link.classList.remove('active');
  });

  if (tabName === 'home') {
    if (heroSection) heroSection.style.display = 'grid';
    if (catalogTitleEl) catalogTitleEl.textContent = "Bosh sahifa — Mashhur liboslar";
  } else if (tabName === 'catalog') {
    if (heroSection) heroSection.style.display = 'none';
    if (catalogTitleEl) catalogTitleEl.textContent = "Barcha Kiyimlar Katalogi";
  } else if (tabName === 'yangi') {
    if (heroSection) heroSection.style.display = 'none';
    if (catalogTitleEl) catalogTitleEl.textContent = "Yangi Kelgan Mahsulotlar (YANGI)";
  } else if (tabName === 'aksiya') {
    if (heroSection) heroSection.style.display = 'none';
    if (catalogTitleEl) catalogTitleEl.textContent = "Aksiya va Chegirmadagi Kiyimlar";
  }

  renderProducts();
}

function getFilteredProducts() {
  let list = [...products];

  // Tab filter
  if (activeTab === 'yangi') {
    list = list.filter(p => p.isNew);
  } else if (activeTab === 'aksiya') {
    list = list.filter(p => p.isSale);
  }

  // Category filter
  if (activeCategory === 'Sevimlilar') {
    const likes = getLikes();
    list = list.filter(p => likes.includes(p.id));
  } else if (activeCategory !== 'Barchasi') {
    list = list.filter(p => p.tag === activeCategory || p.category === activeCategory);
  }

  // Search query filter
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) || 
      p.tag.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (sortBy === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'discount') {
    list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
  }

  return list;
}

// Render dynamic products grid
function renderProducts() {
  if (!productsGrid) return;

  const list = getFilteredProducts();
  const likes = getLikes();

  if (resultCountEl) {
    resultCountEl.textContent = `${list.length} ta mahsulot topildi`;
  }

  if (list.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-products-found">
        <span class="no-icon">🔍</span>
        <h3>Mahsulotlar topilmadi</h3>
        <p>Qidiruv so'rovingiz yoki tanlangan kategoriya bo'yicha kiyimlar mavjud emas.</p>
        <button type="button" class="primary-btn" id="resetFilterBtn">Barcha filtrni tiklash</button>
      </div>
    `;
    document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
      activeCategory = 'Barchasi';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      renderCategoryPills();
      renderProducts();
    });
    return;
  }

  productsGrid.innerHTML = list.map(p => {
    const isLiked = likes.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}">
        <button class="like-btn ${isLiked ? 'liked' : ''}" type="button" aria-label="Sevimlilarga qo'shish">
          <span class="heart-icon">${isLiked ? '♥' : '♡'}</span>
        </button>
        <div class="badges-wrap">
          ${p.isSale ? `<span class="badge sale-badge">-${p.discount}% AKSIYA</span>` : ''}
          ${p.isNew ? `<span class="badge new-badge">YANGI</span>` : ''}
        </div>
        <div class="product-image" onclick="openProductDetail('${p.id}')">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';" />
        </div>
        <div class="product-info">
          <div class="info-top">
            <span class="category">${p.tag || p.category}</span>
            <div class="rating-stars" title="${p.rating} reyting (${p.reviewsCount} sharh)">
              <span class="stars">${renderStars(p.rating)}</span>
              <span class="rating-num">${p.rating}</span>
            </div>
          </div>
          <h4 onclick="openProductDetail('${p.id}')">${p.name}</h4>
          <p class="desc-preview">${p.description.substring(0, 75)}...</p>
          <div class="price-action">
            <div class="price-box">
              <span class="price">${formatCurrency(p.price)}</span>
              ${p.oldPrice > p.price ? `<span class="old-price">${formatCurrency(p.oldPrice)}</span>` : ''}
            </div>
            <div class="btn-group">
              <button class="quick-view-btn" type="button" onclick="openProductDetail('${p.id}')">Batafsil</button>
              <button class="add-to-cart" type="button" data-id="${p.id}">Savatga</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Bind Like & Add to Cart events on cards
  productsGrid.querySelectorAll('.product-card').forEach(card => {
    const pId = card.dataset.id;
    const likeBtn = card.querySelector('.like-btn');
    const addCartBtn = card.querySelector('.add-to-cart');

    likeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLoading(likeBtn, 150);
      setTimeout(() => {
        toggleLikeProduct(pId);
      }, 150);
    });

    addCartBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLoading(addCartBtn, 400);
      setTimeout(() => {
        quickAddToCart(pId);
      }, 400);
    });
  });
}

/**
 * TOGGLE LIKE WITHOUT RE-RENDERING WHOLE GRID
 * Prevents product layout shift or jumping!
 */
function toggleLikeProduct(productId) {
  let likes = getLikes();
  const isLiked = likes.includes(productId);

  if (isLiked) {
    likes = likes.filter(id => id !== productId);
  } else {
    likes.push(productId);
  }
  saveLikes(likes);
  updateHeaderCounters();

  // Update card in DOM seamlessly without re-rendering grid or layout shift
  const card = document.querySelector(`.product-card[data-id="${productId}"]`);
  if (card) {
    const likeBtn = card.querySelector('.like-btn');
    if (likeBtn) {
      const nowLiked = likes.includes(productId);
      likeBtn.classList.toggle('liked', nowLiked);
      const iconSpan = likeBtn.querySelector('.heart-icon');
      if (iconSpan) {
        iconSpan.textContent = nowLiked ? '♥' : '♡';
      } else {
        likeBtn.innerHTML = `<span class="heart-icon">${nowLiked ? '♥' : '♡'}</span>`;
      }
    }
  }

  // Only re-render grid if user is filtering by 'Sevimlilar' tab
  if (activeCategory === 'Sevimlilar') {
    renderProducts();
  }

  // Update detail modal like button if open
  if (selectedProduct && selectedProduct.id === productId) {
    const detailLikeBtn = document.getElementById('detailLikeBtn');
    if (detailLikeBtn) {
      const nowLiked = likes.includes(productId);
      detailLikeBtn.classList.toggle('liked', nowLiked);
      detailLikeBtn.textContent = nowLiked ? '♥ Saqlangan' : '♡ Sevimlilarga';
    }
  }
}

function quickAddToCart(productId) {
  const p = products.find(item => item.id === productId);
  if (!p) return;

  const defaultSize = p.sizes[0] || 'Standart';
  const defaultColor = p.colors[0]?.name || 'Standart';

  addToCartItem(p, 1, defaultSize, defaultColor);
}

function addToCartItem(product, qty = 1, size = 'Standart', color = 'Standart') {
  let cart = getCart();
  const existing = cart.find(i => i.id === product.id && i.size === size && i.color === color);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty,
      size: size,
      color: color
    });
  }

  saveCart(cart);
  updateHeaderCounters();
  updateCartDrawerUI();
  showCartNotificationModal(product, qty, size, color);
}

// --- CART NOTIFICATION MODAL ---
function showCartNotificationModal(product, qty, size, color) {
  if (!cartNotificationModal) return;

  const imgEl = document.getElementById('cartNotifImg');
  const titleEl = document.getElementById('cartNotifTitle');
  const metaEl = document.getElementById('cartNotifMeta');
  const priceEl = document.getElementById('cartNotifPrice');

  if (imgEl) {
    imgEl.src = product.image;
    imgEl.onerror = () => { imgEl.src = FALLBACK_IMAGE; };
  }
  if (titleEl) titleEl.textContent = product.name;
  if (metaEl) metaEl.textContent = `O'lcham: ${size} | Rang: ${color} | Miqdor: ${qty} ta`;
  if (priceEl) priceEl.textContent = formatCurrency(product.price * qty);

  cartNotificationModal.classList.add('open');
  cartNotificationModal.setAttribute('aria-hidden', 'false');
}

// --- PRODUCT DETAIL MODAL & COMMENTS LOGIC ---
function openProductDetail(productId) {
  const p = products.find(item => item.id === productId);
  if (!p || !productDetailModal) return;

  selectedProduct = p;
  currentDetailSize = p.sizes[0] || 'Standart';
  currentDetailColor = p.colors[0]?.name || 'Standart';

  // Modal elements populate
  const imgEl = document.getElementById('modalProductImg');
  if (imgEl) {
    imgEl.src = p.image;
    imgEl.onerror = () => { imgEl.src = FALLBACK_IMAGE; };
  }

  document.getElementById('modalCategory').textContent = p.tag || p.category;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalStars').textContent = renderStars(p.rating);
  document.getElementById('modalRatingNum').textContent = `${p.rating} (${p.reviewsCount} ta izoh)`;
  document.getElementById('modalPrice').textContent = formatCurrency(p.price);

  const oldPriceEl = document.getElementById('modalOldPrice');
  if (p.oldPrice > p.price) {
    oldPriceEl.style.display = 'inline';
    oldPriceEl.textContent = formatCurrency(p.oldPrice);
  } else {
    oldPriceEl.style.display = 'none';
  }

  document.getElementById('modalDesc').textContent = p.description;

  // Like button inside modal
  const detailLikeBtn = document.getElementById('detailLikeBtn');
  const likes = getLikes();
  const isLiked = likes.includes(p.id);
  if (detailLikeBtn) {
    detailLikeBtn.classList.toggle('liked', isLiked);
    detailLikeBtn.textContent = isLiked ? '♥ Saqlangan' : '♡ Sevimlilarga';
  }

  // Render sizes
  const sizesContainer = document.getElementById('modalSizes');
  sizesContainer.innerHTML = p.sizes.map((s, idx) => `
    <button class="size-chip ${idx === 0 ? 'selected' : ''}" type="button" data-size="${s}">${s}</button>
  `).join('');
  sizesContainer.querySelectorAll('.size-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      sizesContainer.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      currentDetailSize = chip.dataset.size;
    });
  });

  // Render colors
  const colorsContainer = document.getElementById('modalColors');
  colorsContainer.innerHTML = p.colors.map((c, idx) => `
    <button class="color-chip ${idx === 0 ? 'selected' : ''}" type="button" data-color="${c.name}" title="${c.name}" style="background-color: ${c.hex}">
      <span class="color-tooltip">${c.name}</span>
    </button>
  `).join('');
  colorsContainer.querySelectorAll('.color-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      colorsContainer.querySelectorAll('.color-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      currentDetailColor = chip.dataset.color;
    });
  });

  // Reset Detail Qty
  const qtyInput = document.getElementById('detailQty');
  if (qtyInput) qtyInput.value = 1;

  // Render reviews list
  renderProductReviews(p);

  productDetailModal.classList.add('open');
  productDetailModal.setAttribute('aria-hidden', 'false');
}

function renderProductReviews(product) {
  const reviewsContainer = document.getElementById('modalReviewsList');
  if (!reviewsContainer) return;

  if (!product.comments || product.comments.length === 0) {
    reviewsContainer.innerHTML = `<p class="no-reviews">Hozircha izohlar mavjud emas. Birinchi bo'lib o'z fikringizni qoldiring!</p>`;
    return;
  }

  reviewsContainer.innerHTML = product.comments.map(c => `
    <div class="review-card">
      <div class="review-header">
        <div class="reviewer-info">
          <div class="avatar">${c.name.charAt(0).toUpperCase()}</div>
          <div>
            <strong>${c.name}</strong>
            <span class="review-date">${c.date || 'Bugun'}</span>
          </div>
        </div>
        <div class="review-stars">${renderStars(c.rating)}</div>
      </div>
      <p class="review-text">${c.text}</p>
    </div>
  `).join('');
}

// Category Pills Renderer
function renderCategoryPills() {
  if (!categoryPillsContainer) return;

  const categories = [
    'Barchasi',
    'Erkaklar',
    'Ayollar',
    'Bolalar',
    'Aksessuarlar',
    'Poyabzal',
    'Sevimlilar'
  ];

  categoryPillsContainer.innerHTML = categories.map(cat => `
    <button class="pill-btn ${activeCategory === cat ? 'active' : ''}" type="button" data-cat="${cat}">
      ${cat === 'Sevimlilar' ? '❤️ ' : ''}${cat}
    </button>
  `).join('');

  categoryPillsContainer.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      triggerLoading(btn, 300);
      activeCategory = btn.dataset.cat;
      renderCategoryPills();
      renderProducts();
    });
  });
}

// Initialize Application & Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  updateHeaderCounters();
  updateCartDrawerUI();
  renderCategoryPills();
  renderProducts();

  // Navigation Links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      triggerLoading(link, 300);
      const target = link.dataset.target;
      if (target) setNavTab(target);
    });
  });

  // Search & Sort Listeners
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Hero Actions
  document.getElementById('heroShopBtn')?.addEventListener('click', () => setNavTab('catalog'));
  document.getElementById('heroViewAllBtn')?.addEventListener('click', () => {
    activeCategory = 'Barchasi';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    renderCategoryPills();
    setNavTab('catalog');
  });

  // Cart Drawer toggles
  cartToggleBtn?.addEventListener('click', () => {
    triggerLoading(cartToggleBtn, 300);
    setTimeout(() => toggleCartPanel(true), 300);
  });

  closeCartBtn?.addEventListener('click', () => {
    triggerLoading(closeCartBtn, 200);
    setTimeout(() => toggleCartPanel(false), 200);
  });

  // Modal Close Handlers
  document.querySelectorAll('.close-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  });

  // Cart Notification Modal Actions
  document.getElementById('viewCartNotifBtn')?.addEventListener('click', () => {
    if (cartNotificationModal) {
      cartNotificationModal.classList.remove('open');
      cartNotificationModal.setAttribute('aria-hidden', 'true');
    }
    toggleCartPanel(true);
  });

  document.getElementById('continueShopNotifBtn')?.addEventListener('click', () => {
    if (cartNotificationModal) {
      cartNotificationModal.classList.remove('open');
      cartNotificationModal.setAttribute('aria-hidden', 'true');
    }
  });

  // Product Detail Modal Actions
  document.getElementById('detailQtyDec')?.addEventListener('click', () => {
    const input = document.getElementById('detailQty');
    if (input && Number(input.value) > 1) input.value = Number(input.value) - 1;
  });

  document.getElementById('detailQtyInc')?.addEventListener('click', () => {
    const input = document.getElementById('detailQty');
    if (input) input.value = Number(input.value) + 1;
  });

  document.getElementById('detailAddToCartBtn')?.addEventListener('click', () => {
    if (!selectedProduct) return;
    const btn = document.getElementById('detailAddToCartBtn');
    triggerLoading(btn, 500);

    const qty = Number(document.getElementById('detailQty')?.value || 1);

    setTimeout(() => {
      addToCartItem(selectedProduct, qty, currentDetailSize, currentDetailColor);
      productDetailModal.classList.remove('open');
      productDetailModal.setAttribute('aria-hidden', 'true');
    }, 500);
  });

  document.getElementById('detailLikeBtn')?.addEventListener('click', () => {
    if (!selectedProduct) return;
    const btn = document.getElementById('detailLikeBtn');
    triggerLoading(btn, 300);

    setTimeout(() => {
      toggleLikeProduct(selectedProduct.id);
    }, 300);
  });

  // Star Rating Selector in Review Form
  const starPickers = document.querySelectorAll('.star-picker span');
  starPickers.forEach(star => {
    star.addEventListener('click', () => {
      newCommentRating = Number(star.dataset.star);
      starPickers.forEach(s => {
        if (Number(s.dataset.star) <= newCommentRating) s.classList.add('selected');
        else s.classList.remove('selected');
      });
    });
  });

  // Submit Review Form
  document.getElementById('addCommentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const nameInput = document.getElementById('commentAuthor');
    const textInput = document.getElementById('commentText');
    const submitBtn = document.getElementById('submitCommentBtn');

    if (!nameInput.value.trim() || !textInput.value.trim()) {
      alert("Iltimos, ismingiz va sharhingizni kiriting!");
      return;
    }

    triggerLoading(submitBtn, 600);

    setTimeout(() => {
      const newComment = {
        id: "c_" + Date.now(),
        name: nameInput.value.trim(),
        rating: newCommentRating,
        date: new Date().toISOString().split('T')[0],
        text: textInput.value.trim()
      };

      // Save custom review
      const customMap = getCustomReviews();
      const existingForProd = customMap[selectedProduct.id] || [];
      customMap[selectedProduct.id] = [newComment, ...existingForProd];
      saveCustomReviews(customMap);

      // Reload products & re-render
      loadProducts();
      selectedProduct = products.find(p => p.id === selectedProduct.id);

      // Re-populate modal detail
      document.getElementById('modalStars').textContent = renderStars(selectedProduct.rating);
      document.getElementById('modalRatingNum').textContent = `${selectedProduct.rating} (${selectedProduct.reviewsCount} ta izoh)`;
      renderProductReviews(selectedProduct);
      renderProducts();

      // Reset form
      nameInput.value = '';
      textInput.value = '';
      newCommentRating = 5;
      starPickers.forEach(s => s.classList.add('selected'));
    }, 600);
  });

  // Checkout Modal Trigger
  document.getElementById('cartCheckoutBtn')?.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
      alert("Savat bo'sh! Iltimos, avval mahsulot qo'shing.");
      return;
    }

    toggleCartPanel(false);

    // Populate checkout summary
    const summaryList = document.getElementById('checkoutSummaryItems');
    const totalEl = document.getElementById('checkoutTotalAmount');
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (summaryList) {
      summaryList.innerHTML = cart.map(i => `
        <div class="summary-row">
          <span>${i.name} (${i.size}, ${i.color}) x${i.qty}</span>
          <strong>${formatCurrency(i.price * i.qty)}</strong>
        </div>
      `).join('');
    }
    if (totalEl) totalEl.textContent = formatCurrency(total);

    if (checkoutModal) {
      checkoutModal.classList.add('open');
      checkoutModal.setAttribute('aria-hidden', 'false');
    }
  });

  // Submit Order Form
  document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('placeOrderBtn');
    triggerLoading(btn, 800);

    const name = document.getElementById('checkoutName')?.value || 'Mijoz';
    const phone = document.getElementById('checkoutPhone')?.value || '';
    const address = document.getElementById('checkoutAddress')?.value || '';

    setTimeout(() => {
      const cart = getCart();
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      // Clear cart
      saveCart([]);
      updateHeaderCounters();
      updateCartDrawerUI();

      if (checkoutModal) {
        checkoutModal.classList.remove('open');
        checkoutModal.setAttribute('aria-hidden', 'true');
      }

      // Populate Order Success Modal
      const orderId = "#KD-" + Math.floor(10000 + Math.random() * 90000);
      document.getElementById('successOrderId').textContent = orderId;
      document.getElementById('successCustomerName').textContent = name;
      document.getElementById('successTotal').textContent = formatCurrency(total);
      document.getElementById('successAddress').textContent = address || "Do'kondan olib ketish";

      if (orderSuccessModal) {
        orderSuccessModal.classList.add('open');
        orderSuccessModal.setAttribute('aria-hidden', 'false');
      }
    }, 800);
  });

  // Logout Button
  logoutBtn?.addEventListener('click', () => {
    triggerLoading(logoutBtn, 600);
    setTimeout(() => {
      localStorage.removeItem('kd_user');
      window.location.href = 'login.html';
    }, 600);
  });
});
