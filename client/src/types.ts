export interface Kategori {
  id_kategori: number;
  nama_kategori: string;
  ikon_kategori: string | null;
}

export interface Produk {
  id_produk: number;
  nama_produk: string;
  deskripsi: string | null;
  harga: number;
  satuan: string;
  stok_angka: number;
  status_stok: "Tersedia" | "Habis";
  foto_produk: string | null;
  id_pedagang: number;
  id_kategori: number;
  nama_kategori: string;
  ikon_kategori: string | null;
  nama_toko: string;
  nomor_blok_kios: string;
  status_buka: "Buka" | "Tutup";
  id_pasar: number;
  nama_pasar: string;
}

export interface Pasar {
  id_pasar: number;
  nama_pasar: string;
  alamat: string;
  jam_operasional: string;
  foto_pasar: string | null;
  jumlah_kios: number;
  jumlah_produk: number;
}

export interface Kios {
  id_pedagang: number;
  id_pasar: number;
  id_denah: number | null;
  nama_toko: string;
  nama_pemilik: string;
  nomor_blok_kios: string;
  koordinat_x: number;
  koordinat_y: number;
  no_whatsapp: string | null;
  foto_kios: string | null;
  status_buka: "Buka" | "Tutup";
  nama_pasar: string;
  alamat_pasar?: string;
  jam_operasional?: string;
  jumlah_produk: number;
  rating_rata: number | null;
  jumlah_ulasan: number;
}

export interface Ulasan {
  id_ulasan: number;
  rating: number;
  komentar: string | null;
  created_at: string;
  nama_lengkap: string;
}

export interface KiosDetail {
  kios: Kios;
  ulasan: Ulasan[];
}

export interface Denah {
  id_denah: number;
  id_pasar: number;
  nama_lantai_atau_blok: string;
  gambar_denah: string | null;
  kios: Kios[];
}

export interface PasarDenah {
  pasar: Pasar;
  denah: Denah[];
}

export interface RiwayatHarga {
  id_riwayat: number;
  id_produk: number;
  harga_lama: number;
  harga_baru: number;
  tanggal_perubahan: string;
}

export interface ApiResponse<T> {
  data: T;
}
