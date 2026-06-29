CREATE TABLE warehouses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE products (
  sku VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL
);

CREATE TABLE stock (
  warehouse_id INT NOT NULL,
  sku VARCHAR(40) NOT NULL,
  qty INT NOT NULL DEFAULT 0,
  PRIMARY KEY (warehouse_id, sku),
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id),
  FOREIGN KEY (sku) REFERENCES products(sku),
  CONSTRAINT chk_qty CHECK (qty >= 0)
);

CREATE TABLE movements (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  warehouse_id INT NOT NULL,
  sku VARCHAR(40) NOT NULL,
  delta INT NOT NULL,
  reason VARCHAR(80),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id),
  FOREIGN KEY (sku) REFERENCES products(sku)
);

INSERT INTO warehouses (code, name) VALUES ('BOG-01', 'Bodega Bogotá Norte'), ('MED-02', 'Bodega Medellín');
INSERT INTO products (sku, name) VALUES ('SKU-1001', 'Kit herramientas'), ('SKU-2002', 'Casco industrial');
INSERT INTO stock (warehouse_id, sku, qty) VALUES (1, 'SKU-1001', 120), (1, 'SKU-2002', 45), (2, 'SKU-1001', 30);
