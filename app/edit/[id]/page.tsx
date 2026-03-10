"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  merek: string;
  jenis: string;
  stok: number;
  harga: number;
  keterangan: string;
}

export default function EditProduct({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    merek: "",
    jenis: "",
    stok: "",
    harga: "",
    keterangan: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`);
        const data = await response.json();

        if (data.success) {
          const product = data.data;
          setFormData({
            merek: product.merek,
            jenis: product.jenis,
            stok: product.stok.toString(),
            harga: product.harga.toString(),
            keterangan: product.keterangan || "",
          });
        } else {
          alert("Produk tidak ditemukan");
          router.push("/");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        alert("Terjadi kesalahan saat memuat data produk");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id, router]);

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

    setSaving(true);

    try {
      const response = await fetch(`/api/products/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Produk berhasil diperbarui");
        router.push("/");
      } else {
        alert("Gagal memperbarui produk: " + data.error);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Terjadi kesalahan saat memperbarui produk");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Memuat data produk...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link href="/" className="back-link">
        ← Kembali ke Daftar Produk
      </Link>

      <div className="header">
        <h1>Edit Produk</h1>
        <p>Perbarui detail kendaraan di inventori</p>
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
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Menyimpan..." : "Update Produk"}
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
