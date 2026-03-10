import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'inventory.db');
const db = new Database(dbPath);

// Initialize database schema
export function initDatabase() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      merek TEXT NOT NULL,
      jenis TEXT NOT NULL,
      stok INTEGER NOT NULL,
      harga REAL NOT NULL,
      keterangan TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.exec(createTable);
  
  // Insert sample data if table is empty
  const count = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  
  if (count.count === 0) {
    const insert = db.prepare(`
      INSERT INTO products (merek, jenis, stok, harga, keterangan)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    insert.run('Toyota', 'SUV', 5, 350000000, 'Toyota Fortuner 2020, kondisi sangat baik');
    insert.run('Toyota', 'Sedan', 3, 280000000, 'Toyota Camry 2019, terawat');
    insert.run('Daihatsu', 'MPV', 8, 180000000, 'Daihatsu Xenia 2021, family car');
    insert.run('Daihatsu', 'Hatchback', 6, 150000000, 'Daihatsu Ayla 2020, hemat BBM');
    insert.run('Toyota', 'MPV', 4, 320000000, 'Toyota Alphard 2019, mewah');
  }
}

export interface Product {
  id?: number;
  merek: string;
  jenis: string;
  stok: number;
  harga: number;
  keterangan: string;
  created_at?: string;
}

export function getAllProducts(): Product[] {
  return db.prepare('SELECT * FROM products ORDER BY id DESC').all() as Product[];
}

export function getProductById(id: number): Product | undefined {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Product | undefined;
}

export function searchProductsByMerek(merek: string): Product[] {
  return db.prepare('SELECT * FROM products WHERE merek LIKE ? ORDER BY id DESC')
    .all(`%${merek}%`) as Product[];
}

export function createProduct(product: Omit<Product, 'id' | 'created_at'>): number {
  const insert = db.prepare(`
    INSERT INTO products (merek, jenis, stok, harga, keterangan)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  const result = insert.run(
    product.merek,
    product.jenis,
    product.stok,
    product.harga,
    product.keterangan
  );
  
  return result.lastInsertRowid as number;
}

export function updateProduct(id: number, product: Omit<Product, 'id' | 'created_at'>): boolean {
  const update = db.prepare(`
    UPDATE products
    SET merek = ?, jenis = ?, stok = ?, harga = ?, keterangan = ?
    WHERE id = ?
  `);
  
  const result = update.run(
    product.merek,
    product.jenis,
    product.stok,
    product.harga,
    product.keterangan,
    id
  );
  
  return result.changes > 0;
}

export function deleteProduct(id: number): boolean {
  const del = db.prepare('DELETE FROM products WHERE id = ?');
  const result = del.run(id);
  return result.changes > 0;
}

// Initialize database on import
initDatabase();

export default db;
