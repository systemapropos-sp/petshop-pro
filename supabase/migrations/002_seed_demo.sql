-- Datos demo de productos
INSERT INTO products (id, name, description, price, category, image, stock) VALUES
('11111111-1111-1111-1111-111111111111', 'Alimento Premium Perros', 'Alimento balanceado de alta calidad para perros adultos. Rico en proteínas y vitaminas.', 24.99, 'Perros', '/products/dog-food.jpg', 50),
('22222222-2222-2222-2222-222222222222', 'Alimento Premium Gatos', 'Alimento super premium para gatos de todas las edades. Sabor a pollo y salmón.', 19.99, 'Gatos', '/products/cat-food.jpg', 40),
('33333333-3333-3333-3333-333333333333', 'Hueso de Goma Resistente', 'Juguete masticable de goma natural, ideal para mantener los dientes limpios.', 8.99, 'Perros', '/products/dog-toy.jpg', 30),
('44444444-4444-4444-4444-444444444444', 'Varita con Plumas', 'Juguete interactivo para gatos con plumas coloridas y cascabel.', 5.99, 'Gatos', '/products/cat-toy.jpg', 60),
('55555555-5555-5555-5555-555555555555', 'Cama Cozy para Mascotas', 'Cama redonda ultra suave para perros y gatos pequeños. Lavable.', 34.99, 'Accesorios', '/products/pet-bed.jpg', 20),
('66666666-6666-6666-6666-666666666666', 'Kit de Aseo Completo', 'Set de cepillo, cortaúñas y shampoo para el cuidado de tu mascota.', 15.99, 'Aseo', '/products/grooming-kit.jpg', 25),
('77777777-7777-7777-7777-777777777777', 'Pecera Completa 20L', 'Pecera con filtro, iluminación LED, grava decorativa y plantas artificiales.', 89.99, 'Peces', '/products/fish-tank.jpg', 10),
('88888888-8888-8888-8888-888888888888', 'Jaula para Aves Elegant', 'Jaula espaciosa de metal con columpio, comederos y bandeja extraíble.', 45.99, 'Aves', '/products/bird-cage.jpg', 15),
('99999999-9999-9999-9999-999999999999', 'Collar y Correa Set', 'Collar ajustable con correa de nylon resistente. Color azul marino.', 12.99, 'Accesorios', '/products/leash-collar.jpg', 35),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Alimento Tropical Peces', 'Escamas nutritivas para peces tropicales. Mejora los colores naturales.', 6.99, 'Peces', '/products/fish-food.jpg', 45);

-- Pedido demo
INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, address, total, status, items) VALUES
('ORD-DEMO01', 'Cliente Demo', 'demo@petshop.com', '+1 234 567 890', 'Calle Principal 123, Ciudad', 54.98, 'processing', '[{"product_id":"11111111-1111-1111-1111-111111111111","product_name":"Alimento Premium Perros","quantity":1,"unit_price":24.99},{"product_id":"33333333-3333-3333-3333-333333333333","product_name":"Hueso de Goma Resistente","quantity":1,"unit_price":8.99},{"product_id":"55555555-5555-5555-5555-555555555555","product_name":"Cama Cozy para Mascotas","quantity":1,"unit_price":34.99}]');
