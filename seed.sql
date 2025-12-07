-- CLEAR OLD DATA
DELETE FROM products;

-- INSERT 24 PRODUCTS WITH REAL IMAGE URLS
INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES
-- Electronics
('Aurora Headphones', 'Electronics', 'Over-ear noise-cancelling headphones', 'Premium over-ear headphones with active noise cancellation and 30hr battery life.', 129.99, 'https://images.unsplash.com/photo-1519677100203-a0e668c92439'),
('Kindle-style E-Reader', 'Electronics', '6-inch glare-free display', 'Readable in bright sunlight, 8GB storage, weeks of battery backup.', 89.00, 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0ea'),
('Xenon Smartwatch', 'Electronics', 'Fitness tracking smartwatch', 'Heart rate monitor, GPS, sleep tracking, waterproof.', 149.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'),
('Nebula Bluetooth Speaker', 'Electronics', 'Portable wireless speaker', 'Deep bass, 12-hour playtime, splash-proof.', 45.00, 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad'),

-- Books
('JavaScript Mastery', 'Books', 'Beginner to advanced JS guide', 'Comprehensive JavaScript concepts, ES6+, and real projects.', 19.99, 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f'),
('React in Action', 'Books', 'React fundamentals to advanced patterns', 'Learn React, hooks, advanced patterns, and production tips.', 23.99, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'),
('Think & Grow Rich', 'Books', 'Classic success principles', 'Timeless guide on mindset, success, and personal growth.', 11.50, 'https://images.unsplash.com/photo-1512820790803-83ca734da794'),

-- Home
('Lumen Desk Lamp', 'Home', 'LED desk lamp with dimmer', 'Adjustable arm, touch dimmer, 3 color temperatures.', 39.00, 'https://images.unsplash.com/photo-1598300053650-1cfb47b7e64f'),
('Aroma Diffuser', 'Home', 'Ultrasonic essential oil diffuser', '7 LED colors, auto shut-off, silent operation.', 25.99, 'https://images.unsplash.com/photo-1600185564576-48d6a0c2cb35'),
('Crest Wall Clock', 'Home', 'Minimal modern wall clock', 'Silent movement, matte finish, 12-inch diameter.', 17.99, 'https://images.unsplash.com/photo-1503602642458-232111445657'),

-- Bags
('Voyage Backpack', 'Bags', 'Water-resistant daypack', '30L backpack with laptop sleeve and strong straps.', 59.99, 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'),
('Metro Sling Bag', 'Bags', 'Compact crossbody bag', 'Waterproof fabric, USB port, adjustable strap.', 29.50, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f'),

-- Kitchen
('Steel Kettle', 'Kitchen', '1.5L stainless steel kettle', 'Fast boil, auto shut-off, cool-touch handle.', 34.00, 'https://images.unsplash.com/photo-1585238341824-88fcbcb71f6b'),
('Chef Knife Set', 'Kitchen', '3-piece premium knife set', 'High carbon steel, ergonomic grip, rust-resistant.', 27.99, 'https://images.unsplash.com/photo-1601050690597-dfbb1e7b43c9'),
('Apex Lunch Box', 'Kitchen', 'Insulated 3-layer lunch box', 'Keeps food hot for 6 hours, BPA-free.', 16.99, 'https://images.unsplash.com/photo-1626308463043-d3c2b5a64a6b'),

-- Fashion
('Aero Sneakers', 'Fashion', 'Lightweight running shoes', 'Breathable mesh, shock absorption, anti-slip sole.', 54.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
('Polar Sunglasses', 'Fashion', 'UV-protection sunglasses', 'Polarized lenses, unisex, matte finish.', 19.99, 'https://images.unsplash.com/photo-1518544801958-efcbf8a7ec10'),

-- Fitness
('Flex Yoga Mat', 'Fitness', 'Non-slip yoga mat', '6mm cushioning, sweat-proof, travel friendly.', 21.00, 'https://images.unsplash.com/photo-1599058917212-d750089bc07f'),
('Hydra Steel Bottle', 'Fitness', 'Insulated water bottle 750ml', 'Keeps cold for 24 hours, leakproof.', 14.50, 'https://images.unsplash.com/photo-1600170311836-23c5f1a5f5ee'),

-- Toys
('Robo Car', 'Toys', 'Remote control sports car', 'Rechargeable battery, fast speed, LED lights.', 22.99, 'https://images.unsplash.com/photo-1617081552257-0fb368cd96c8'),
('Puzzle Cube 3x3', 'Toys', 'Smooth rotation cube', 'Speed-cube design, durable plastic.', 6.99, 'https://images.unsplash.com/photo-1591351695200-fd9c0602cdbf'),

-- Garden
('Mini Plant Pot Set', 'Garden', 'Set of 3 ceramic pots', 'Perfect for indoor plants, water-drainage holes.', 12.99, 'https://images.unsplash.com/photo-1560184897-67f4c31c7c1f'),
('Garden Sprayer', 'Garden', 'Multipurpose spray bottle', '1L capacity, adjustable nozzle.', 8.50, 'https://images.unsplash.com/photo-1592853625602-96fbb176cd0a'),

-- Stationery
('Atlas Notebook', 'Stationery', 'Hardcover ruled notebook', '200 pages, recycled paper, elastic closure.', 9.50, 'https://images.unsplash.com/photo-1519682337058-a94d519337bc'),

-- Accessories
('Orbit Keychain', 'Accessories', 'Premium metal keychain', 'Scratch-resistant, sleek and durable.', 4.99, 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866');
