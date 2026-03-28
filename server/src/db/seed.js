import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const DEFAULT_USER_ID = '00000000-0000-0000-0000-000000000001';

const categories = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Books', slug: 'books' },
  { name: 'Clothing', slug: 'clothing' },
  { name: 'Home & Kitchen', slug: 'home-kitchen' },
  { name: 'Sports', slug: 'sports' },
];

// price_paise: price in Indian paise (1 INR = 100 paise)
const products = [
  // Electronics (10 products)
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling over-ear headphones with 30-hour battery life, deep bass, and foldable design.',
    price_paise: 249900,
    stock_quantity: 45,
    image_urls: [
      'https://picsum.photos/seed/headphones1/500/500',
      'https://picsum.photos/seed/headphones2/500/500',
    ],
    category: 'electronics',
    rating: 4.5,
    review_count: 1243,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches, anti-ghosting, and a durable aluminum frame.',
    price_paise: 399900,
    stock_quantity: 30,
    image_urls: [
      'https://picsum.photos/seed/keyboard1/500/500',
      'https://picsum.photos/seed/keyboard2/500/500',
    ],
    category: 'electronics',
    rating: 4.3,
    review_count: 876,
  },
  {
    name: '4K Ultra HD Smart TV — 55"',
    description: 'Stunning 4K OLED display with built-in Alexa, HDR10+, and seamless streaming apps.',
    price_paise: 5999900,
    stock_quantity: 15,
    image_urls: [
      'https://picsum.photos/seed/tv1/500/500',
      'https://picsum.photos/seed/tv2/500/500',
    ],
    category: 'electronics',
    rating: 4.7,
    review_count: 2345,
  },
  {
    name: 'Wireless Charging Pad',
    description: '15W fast wireless charger compatible with all Qi-enabled devices. Slim design with anti-slip surface.',
    price_paise: 149900,
    stock_quantity: 60,
    image_urls: ['https://picsum.photos/seed/charger1/500/500'],
    category: 'electronics',
    rating: 4.1,
    review_count: 512,
  },
  {
    name: 'True Wireless Earbuds',
    description: 'Active noise cancellation, 24-hour total battery life, IPX5 water-resistant, and premium sound quality.',
    price_paise: 179900,
    stock_quantity: 80,
    image_urls: [
      'https://picsum.photos/seed/earbuds1/500/500',
      'https://picsum.photos/seed/earbuds2/500/500',
    ],
    category: 'electronics',
    rating: 4.4,
    review_count: 987,
  },
  {
    name: 'Portable Power Bank 20000mAh',
    description: 'High-capacity portable charger with dual USB-C and USB-A ports, 65W PD fast charging.',
    price_paise: 299900,
    stock_quantity: 55,
    image_urls: ['https://picsum.photos/seed/powerbank1/500/500'],
    category: 'electronics',
    rating: 4.2,
    review_count: 634,
  },
  {
    name: 'Smart Home Security Camera',
    description: '1080p HD outdoor camera with night vision, two-way audio, motion alerts, and cloud storage.',
    price_paise: 349900,
    stock_quantity: 25,
    image_urls: [
      'https://picsum.photos/seed/camera1/500/500',
      'https://picsum.photos/seed/camera2/500/500',
    ],
    category: 'electronics',
    rating: 4.0,
    review_count: 421,
  },
  {
    name: 'Laptop Stand Adjustable',
    description: 'Ergonomic aluminum laptop stand with 6 height settings, compatible with 10–17" laptops.',
    price_paise: 99900,
    stock_quantity: 70,
    image_urls: ['https://picsum.photos/seed/stand1/500/500'],
    category: 'electronics',
    rating: 4.6,
    review_count: 1102,
  },
  {
    name: 'USB-C Hub 7-in-1',
    description: 'Compact multiport adapter with 4K HDMI, 3 USB-A, USB-C PD, SD card reader, and microSD slot.',
    price_paise: 199900,
    stock_quantity: 40,
    image_urls: ['https://picsum.photos/seed/hub1/500/500'],
    category: 'electronics',
    rating: 4.3,
    review_count: 756,
  },
  {
    name: 'Smart LED Desk Lamp',
    description: 'Eye-caring LED desk lamp with touch control, 5 colour temperatures, USB charging port.',
    price_paise: 129900,
    stock_quantity: 35,
    image_urls: [
      'https://picsum.photos/seed/lamp1/500/500',
      'https://picsum.photos/seed/lamp2/500/500',
    ],
    category: 'electronics',
    rating: 4.4,
    review_count: 589,
  },

  // Books (6 products)
  {
    name: 'Clean Code',
    description: 'A handbook of agile software craftsmanship by Robert C. Martin. Essential for every developer.',
    price_paise: 79900,
    stock_quantity: 100,
    image_urls: ['https://picsum.photos/seed/cleancode/500/500'],
    category: 'books',
    rating: 4.8,
    review_count: 5432,
  },
  {
    name: 'The Pragmatic Programmer',
    description: 'Your journey to mastery. A classic guide that spans across career stages for software engineers.',
    price_paise: 89900,
    stock_quantity: 85,
    image_urls: ['https://picsum.photos/seed/pragmatic/500/500'],
    category: 'books',
    rating: 4.7,
    review_count: 3211,
  },
  {
    name: 'Atomic Habits',
    description: 'An easy and proven way to build good habits and break bad ones by James Clear.',
    price_paise: 49900,
    stock_quantity: 200,
    image_urls: ['https://picsum.photos/seed/atomichabits/500/500'],
    category: 'books',
    rating: 4.9,
    review_count: 8901,
  },
  {
    name: 'Designing Data-Intensive Applications',
    description: 'The definitive guide to modern data systems architecture by Martin Kleppmann.',
    price_paise: 119900,
    stock_quantity: 60,
    image_urls: ['https://picsum.photos/seed/ddia/500/500'],
    category: 'books',
    rating: 4.8,
    review_count: 2876,
  },
  {
    name: 'The Psychology of Money',
    description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.',
    price_paise: 39900,
    stock_quantity: 150,
    image_urls: ['https://picsum.photos/seed/psymoney/500/500'],
    category: 'books',
    rating: 4.7,
    review_count: 6543,
  },
  {
    name: 'Deep Work',
    description: 'Rules for focused success in a distracted world by Cal Newport.',
    price_paise: 44900,
    stock_quantity: 120,
    image_urls: ['https://picsum.photos/seed/deepwork/500/500'],
    category: 'books',
    rating: 4.6,
    review_count: 4321,
  },

  // Clothing (6 products)
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Soft, breathable 100% organic cotton crew-neck T-shirt. Available in multiple colours.',
    price_paise: 59900,
    stock_quantity: 200,
    image_urls: [
      'https://picsum.photos/seed/tshirt1/500/500',
      'https://picsum.photos/seed/tshirt2/500/500',
    ],
    category: 'clothing',
    rating: 4.3,
    review_count: 1876,
  },
  {
    name: 'Slim Fit Chinos',
    description: 'Modern slim fit trousers in stretch cotton blend. Versatile for office and casual wear.',
    price_paise: 199900,
    stock_quantity: 90,
    image_urls: ['https://picsum.photos/seed/chinos1/500/500'],
    category: 'clothing',
    rating: 4.2,
    review_count: 943,
  },
  {
    name: 'Waterproof Jacket',
    description: 'Lightweight, packable waterproof jacket with sealed seams and adjustable hood.',
    price_paise: 349900,
    stock_quantity: 50,
    image_urls: [
      'https://picsum.photos/seed/jacket1/500/500',
      'https://picsum.photos/seed/jacket2/500/500',
    ],
    category: 'clothing',
    rating: 4.5,
    review_count: 1234,
  },
  {
    name: 'Running Shorts',
    description: '5" inseam lightweight running shorts with built-in liner and side pockets.',
    price_paise: 89900,
    stock_quantity: 110,
    image_urls: ['https://picsum.photos/seed/shorts1/500/500'],
    category: 'clothing',
    rating: 4.4,
    review_count: 678,
  },
  {
    name: 'Thermal Hoodie',
    description: 'Warm fleece-lined pullover hoodie with kangaroo pocket. Ideal for cold weather.',
    price_paise: 249900,
    stock_quantity: 75,
    image_urls: [
      'https://picsum.photos/seed/hoodie1/500/500',
      'https://picsum.photos/seed/hoodie2/500/500',
    ],
    category: 'clothing',
    rating: 4.6,
    review_count: 1543,
  },
  {
    name: 'Formal Oxford Shoes',
    description: 'Genuine leather Oxford shoes with cushioned insoles and durable rubber outsoles.',
    price_paise: 499900,
    stock_quantity: 40,
    image_urls: ['https://picsum.photos/seed/shoes1/500/500'],
    category: 'clothing',
    rating: 4.3,
    review_count: 567,
  },

  // Home & Kitchen (5 products)
  {
    name: 'Stainless Steel Pressure Cooker 5L',
    description: 'ISI-certified 5-litre stainless steel pressure cooker with safety valve and induction compatible base.',
    price_paise: 299900,
    stock_quantity: 65,
    image_urls: [
      'https://picsum.photos/seed/cooker1/500/500',
      'https://picsum.photos/seed/cooker2/500/500',
    ],
    category: 'home-kitchen',
    rating: 4.6,
    review_count: 2134,
  },
  {
    name: 'Non-Stick Cookware Set (5-Piece)',
    description: 'Hard-anodized non-stick cookware set including frying pan, saucepan, and casserole with lids.',
    price_paise: 549900,
    stock_quantity: 30,
    image_urls: ['https://picsum.photos/seed/cookware1/500/500'],
    category: 'home-kitchen',
    rating: 4.4,
    review_count: 987,
  },
  {
    name: 'Air Purifier with HEPA Filter',
    description: 'Covers up to 350 sq ft, removes 99.97% of airborne particles, ultra-quiet with auto mode.',
    price_paise: 1299900,
    stock_quantity: 20,
    image_urls: [
      'https://picsum.photos/seed/airpurifier1/500/500',
      'https://picsum.photos/seed/airpurifier2/500/500',
    ],
    category: 'home-kitchen',
    rating: 4.5,
    review_count: 1432,
  },
  {
    name: 'Robot Vacuum Cleaner',
    description: 'Smart mapping robot vacuum with 2000Pa suction, Wi-Fi control, and automatic recharging.',
    price_paise: 2499900,
    stock_quantity: 12,
    image_urls: [
      'https://picsum.photos/seed/vacuum1/500/500',
      'https://picsum.photos/seed/vacuum2/500/500',
    ],
    category: 'home-kitchen',
    rating: 4.3,
    review_count: 765,
  },
  {
    name: 'Bamboo Cutting Board Set',
    description: 'Set of 3 eco-friendly bamboo cutting boards with juice grooves. Dishwasher safe.',
    price_paise: 149900,
    stock_quantity: 90,
    image_urls: ['https://picsum.photos/seed/cuttingboard1/500/500'],
    category: 'home-kitchen',
    rating: 4.7,
    review_count: 2876,
  },

  // Sports (5 products)
  {
    name: 'Yoga Mat Premium',
    description: '6mm thick non-slip yoga mat with alignment lines, carrying strap, and eco-friendly TPE material.',
    price_paise: 179900,
    stock_quantity: 120,
    image_urls: [
      'https://picsum.photos/seed/yogamat1/500/500',
      'https://picsum.photos/seed/yogamat2/500/500',
    ],
    category: 'sports',
    rating: 4.6,
    review_count: 3421,
  },
  {
    name: 'Adjustable Dumbbell Set 5–25 kg',
    description: 'Space-saving adjustable dumbbells that replace 15 sets. Easy dial weight selector.',
    price_paise: 1999900,
    stock_quantity: 18,
    image_urls: ['https://picsum.photos/seed/dumbbell1/500/500'],
    category: 'sports',
    rating: 4.7,
    review_count: 1234,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Set of 5 resistance bands (10–50 lbs) with handles, ankle straps, and door anchor.',
    price_paise: 129900,
    stock_quantity: 150,
    image_urls: ['https://picsum.photos/seed/bands1/500/500'],
    category: 'sports',
    rating: 4.5,
    review_count: 2109,
  },
  {
    name: 'Running Shoes — Lightweight',
    description: 'Ultra-lightweight mesh running shoes with responsive foam midsole and breathable upper.',
    price_paise: 699900,
    stock_quantity: 55,
    image_urls: [
      'https://picsum.photos/seed/runshoes1/500/500',
      'https://picsum.photos/seed/runshoes2/500/500',
    ],
    category: 'sports',
    rating: 4.4,
    review_count: 876,
  },
  {
    name: 'Smart Fitness Watch',
    description: 'GPS fitness tracker with heart rate monitor, sleep tracking, 50m water resistance, and 7-day battery.',
    price_paise: 1499900,
    stock_quantity: 35,
    image_urls: [
      'https://picsum.photos/seed/fitwatch1/500/500',
      'https://picsum.photos/seed/fitwatch2/500/500',
    ],
    category: 'sports',
    rating: 4.5,
    review_count: 1567,
  },
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Insert default user
    await client.query(`
      INSERT INTO users (id, email, name)
      VALUES ($1, $2, $3)
      ON CONFLICT (id) DO NOTHING
    `, [DEFAULT_USER_ID, 'default@amazon-clone.dev', 'Default User']);

    // Insert categories and collect id map
    const categoryMap = {};
    for (const cat of categories) {
      const { rows } = await client.query(`
        INSERT INTO categories (name, slug)
        VALUES ($1, $2)
        ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
        RETURNING id
      `, [cat.name, cat.slug]);
      categoryMap[cat.slug] = rows[0].id;
    }

    // Insert products
    for (const product of products) {
      const categoryId = categoryMap[product.category];
      await client.query(`
        INSERT INTO products
          (category_id, name, description, price_paise, stock_quantity, image_urls, rating, review_count)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT DO NOTHING
      `, [
        categoryId,
        product.name,
        product.description,
        product.price_paise,
        product.stock_quantity,
        product.image_urls,
        product.rating,
        product.review_count,
      ]);
    }

    await client.query('COMMIT');
    console.log(`✅ Seeded: 1 user, ${categories.length} categories, ${products.length} products`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Seed failed:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
