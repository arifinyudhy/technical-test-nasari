"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  merek: string;
  jenis: string;
  stok: number;
  harga: number;
  keterangan: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async (merek?: string) => {
    try {
      setLoading(true);
      const url = merek
        ? `/api/products?merek=${encodeURIComponent(merek)}`
        : "/api/products";

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(searchTerm);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        alert("Produk berhasil dihapus");
        fetchProducts(searchTerm);
      } else {
        alert("Gagal menghapus produk");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Terjadi kesalahan saat menghapus produk");
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>PT XYZ - Inventory Management</h1>
        <p>Sistem Manajemen Inventori Kendaraan Bekas</p>
      </div>

      <div className="controls">
        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Cari berdasarkan merek (Toyota, Daihatsu, dll...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Cari
          </button>
          {searchTerm && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearchTerm("");
                fetchProducts();
              }}
            >
              Reset
            </button>
          )}
        </form>
        <Link href="/create" className="btn btn-secondary">
          + Tambah Produk
        </Link>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Memuat data...</div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: "1.2rem", marginBottom: "10px" }}>
              Tidak ada produk ditemukan
            </p>
            {searchTerm && (
              <p>Coba kata kunci lain atau tambahkan produk baru</p>
            )}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID Produk</th>
                <th>Merek Produk</th>
                <th>Jenis Produk</th>
                <th>Jumlah Stok</th>
                <th>Harga</th>
                <th>Keterangan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    <strong>{product.merek}</strong>
                  </td>
                  <td>{product.jenis}</td>
                  <td className="stock">{product.stok}</td>
                  <td className="price">{formatPrice(product.harga)}</td>
                  <td>{product.keterangan}</td>
                  <td className="actions">
                    <Link href={`/edit/${product.id}`} className="btn btn-edit">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
