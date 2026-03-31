-- 002_seed_demo_products.sql
-- Seed script for Everywear Bangladesh Ltd.
-- Contains 20 demo products using real Unsplash URLs

INSERT INTO public.products (name, slug, description, price, sale_price, category, images, sizes, colors, stock, is_featured)
VALUES
-- Men's Categories
('Classic Oxford Formal Shirt', 'classic-oxford-formal-shirt', 'A meticulously tailored premium cotton formal shirt for elegant occasions.', 4500, NULL, 'Men', 
 '["https://images.unsplash.com/photo-1596755095605-09cda81f1489?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1620012253295-c159ce24ec41?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "White", "hex": "#ffffff"}]', 50, true),

('Linen Summer Blazer', 'linen-summer-blazer', 'Lightweight linen blazer perfect for the sophisticated modern man.', 12000, 10500, 'Men', 
 '["https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80"]',
 '["M", "L", "XL"]', '[{"name": "Navy", "hex": "#000080"}]', 15, true),

('Signature Silk Tie', 'signature-silk-tie', '100% pure silk tie featuring a subtle micro-pattern.', 2500, NULL, 'Accessories', 
 '["https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=80"]',
 '["ONE SIZE"]', '[{"name": "Burgundy", "hex": "#800020"}]', 100, false),

('Tailored Chinos', 'tailored-chinos', 'Versatile tailored chinos for semi-formal settings.', 3500, NULL, 'Men', 
 '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80"]',
 '["30", "32", "34", "36"]', '[{"name": "Beige", "hex": "#f5f5dc"}]', 40, false),

('Luxury Cashmere Sweater', 'luxury-cashmere-sweater', 'Ultra-soft cashmere v-neck sweater, perfect for cold weather layering.', 8500, NULL, 'Men', 
 '["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "Charcoal", "hex": "#36454f"}]', 25, false),

-- Women's Categories
('Silk Evening Gown', 'silk-evening-gown', 'An exquisite floor-length silk gown with delicate draping.', 25000, 21000, 'Women', 
 '["https://images.unsplash.com/photo-1566160983226-444ae08a3423?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1515347619152-4a00cb08ad6c?auto=format&fit=crop&w=1200&q=80"]',
 '["XS", "S", "M", "L"]', '[{"name": "Emerald", "hex": "#50c878"}]', 10, true),

('Floral Summer Midi Dress', 'floral-summer-midi-dress', 'Breezy and elegant midi dress with custom floral print.', 5500, NULL, 'Women', 
 '["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L"]', '[{"name": "Floral White", "hex": "#fffafa"}]', 45, true),

('High-Waisted Palazzo Pants', 'high-waisted-palazzo-pants', 'Flowy palazzo pants offering immense comfort without compromising style.', 4200, 3800, 'Women', 
 '["https://images.unsplash.com/photo-1509631179647-0c952806c9bc?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1582533561751-2d7c5ed24b33?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "Black", "hex": "#000000"}]', 30, false),

('Structured Leather Tote', 'structured-leather-tote', 'A premium authentic leather tote bag for everyday luxury.', 14000, NULL, 'Accessories', 
 '["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=1200&q=80"]',
 '["ONE SIZE"]', '[{"name": "Tan", "hex": "#d2b48c"}]', 20, true),

('Pearl Drop Earrings', 'pearl-drop-earrings', 'Minimalist fresh-water pearl drop earrings with 18k gold accents.', 8000, NULL, 'Accessories', 
 '["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1599643477877-506e788e04e6?auto=format&fit=crop&w=1200&q=80"]',
 '["ONE SIZE"]', '[{"name": "Gold", "hex": "#ffd700"}]', 35, false),

-- Streetwear & Casual (Neutral / Unisex)
('Oversized Heavyweight Hoodie', 'oversized-heavyweight-hoodie', 'Premium structured streetwear hoodie made of 450gsm pure cotton.', 5500, NULL, 'Casual', 
 '["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=80"]',
 '["M", "L", "XL", "XXL"]', '[{"name": "Off White", "hex": "#f5f5f5"}]', 60, true),

('Essential Minimalist T-Shirt', 'essential-minimalist-t-shirt', 'The perfect blank canvas. Soft, durable everyday tee.', 1800, NULL, 'Casual', 
 '["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "White", "hex": "#ffffff"}]', 200, false),

('Vintage Wash Denim Jacket', 'vintage-wash-denim-jacket', 'Timeless denim jacket with subtle distressing details.', 7500, 6800, 'Casual', 
 '["https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "Vintage Blue", "hex": "#4b6181"}]', 25, false),

('Utility Cargo Pants', 'utility-cargo-pants', 'Functional luxury cargo pants with adjustable hem toggles.', 4800, NULL, 'Casual', 
 '["https://images.unsplash.com/photo-1629472648782-9e9efc1529d8?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80"]',
 '["30", "32", "34", "36"]', '[{"name": "Olive", "hex": "#556b2f"}]', 30, false),

('Chunky Sole Leather Sneakers', 'chunky-sole-leather-sneakers', 'Modern minimalist sneakers built with genuine calfskin leather.', 12000, NULL, 'Accessories', 
 '["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80"]',
 '["40", "41", "42", "43", "44"]', '[{"name": "White", "hex": "#ffffff"}]', 15, true),

-- Additional Mix
('Elegant Trench Coat', 'elegant-trench-coat', 'Classic double-breasted trench coat with a water-resistant finish.', 18000, 16500, 'Women', 
 '["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L"]', '[{"name": "Camel", "hex": "#c19a6b"}]', 12, true),

('Slim Fit Turtleneck', 'slim-fit-turtleneck', 'Luxurious rib-knit turtleneck, an essential winter staple.', 3200, NULL, 'Men', 
 '["https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "Black", "hex": "#000000"}]', 50, false),

('Satin Slip Skirt', 'satin-slip-skirt', 'Bias-cut satin skirt that flawlessly catches the light.', 3800, NULL, 'Women', 
 '["https://images.unsplash.com/photo-1583398458927-4c0dceeccca6?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1551046894-358baf009b0a?auto=format&fit=crop&w=1200&q=80"]',
 '["XS", "S", "M", "L"]', '[{"name": "Champagne", "hex": "#f7e7ce"}]', 35, false),

('Unisex Graphic Print Tee', 'unisex-graphic-print-tee', 'Limited edition Everywear logo t-shirt printed on thick cotton.', 2200, NULL, 'Casual', 
 '["https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1563385614-2795bd7683d7?auto=format&fit=crop&w=1200&q=80"]',
 '["S", "M", "L", "XL"]', '[{"name": "Charcoal Grey", "hex": "#36454f"}]', 80, true),

('Gold Chain Necklace', 'gold-chain-necklace', 'Subtle, tarnish-free 14k gold plated chain link necklace.', 4500, NULL, 'Accessories', 
 '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80", "https://images.unsplash.com/photo-1599643477877-506e788e04e6?auto=format&fit=crop&w=1200&q=80"]',
 '["ONE SIZE"]', '[{"name": "Gold", "hex": "#ffd700"}]', 25, false)
ON CONFLICT (slug) DO NOTHING;
