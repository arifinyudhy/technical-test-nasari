"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateProduct() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    merek: "",
    jenis: "",
    stok: "",
    harga: "",
    keterangan: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.merek ||
      !formData.jenis ||
      !formData.stok ||
      !formData.harga
    ) {
      alert("Mohon lengkapi semua field yang wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Produk berhasil ditambahkan");
        router.push("/");
      } else {
        alert("Gagal menambahkan produk: " + data.error);
      }
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Terjadi kesalahan saat menambahkan produk");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <Link href="/" className="back-link">
        ← Kembali ke Daftar Produk
      </Link>

      <div className="header">
        <h1>Tambah Produk Baru</h1>
        <p>Masukkan detail kendaraan yang akan ditambahkan ke inventori</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="merek">Merek Produk *</label>
            <select
              id="merek"
              name="merek"
              value={formData.merek}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Merek</option>
              <option value="Toyota">Toyota</option>
              <option value="Daihatsu">Daihatsu</option>
              <option value="Honda">Honda</option>
              <option value="Mitsubishi">Mitsubishi</option>
              <option value="Suzuki">Suzuki</option>
              <option value="Nissan">Nissan</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="jenis">Jenis Produk *</label>
            <select
              id="jenis"
              name="jenis"
              value={formData.jenis}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Jenis</option>
              <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="MPV">MPV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Pick-up">Pick-up</option>
              <option value="Van">Van</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="stok">Jumlah Stok *</label>
            <input
              type="number"
              id="stok"
              name="stok"
              value={formData.stok}
              onChange={handleChange}
              min="0"
              required
              placeholder="Masukkan jumlah stok"
            />
          </div>

          <div className="form-group">
            <label htmlFor="harga">Harga (Rp) *</label>
            <input
              type="number"
              id="harga"
              name="harga"
              value={formData.harga}
              onChange={handleChange}
              min="0"
              step="1000000"
              required
              placeholder="Masukkan harga (contoh: 350000000)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="keterangan">Keterangan</label>
            <textarea
              id="keterangan"
              name="keterangan"
              value={formData.keterangan}
              onChange={handleChange}
              placeholder="Masukkan keterangan detail tentang kendaraan (tahun, kondisi, fitur, dll)"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Menyimpan..." : "Simpan Produk"}
            </button>
            <Link href="/" className="btn btn-secondary">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
