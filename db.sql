-- Table Pelanggan
CREATE TABLE pelanggan (
    id_pelanggan INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    no_telp VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    alamat TEXT,
    tanggal_daftar DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table Kendaraan
CREATE TABLE kendaraan (
    id_kendaraan INT AUTO_INCREMENT PRIMARY KEY,
    id_pelanggan INT,
    jenis ENUM('mobil', 'motor') NOT NULL,
    merk VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    tahun INT,
    nomor_polisi VARCHAR(15) UNIQUE,
    nomor_rangka VARCHAR(50),
    nomor_mesin VARCHAR(50),
    FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id_pelanggan)
);

-- Table Service
CREATE TABLE service (
    id_service INT AUTO_INCREMENT PRIMARY KEY,
    id_kendaraan INT,
    tanggal_masuk DATETIME DEFAULT CURRENT_TIMESTAMP,
    tanggal_selesai DATETIME,
    keluhan TEXT,
    status ENUM('menunggu', 'diagnosa', 'perbaikan', 'selesai', 'diambil') DEFAULT 'menunggu',
    total_biaya DECIMAL(12,2) DEFAULT 0,
    FOREIGN KEY (id_kendaraan) REFERENCES kendaraan(id_kendaraan)
);

-- Table Item Service
CREATE TABLE item_service (
    id_item INT AUTO_INCREMENT PRIMARY KEY,
    id_service INT,
    nama_item VARCHAR(100) NOT NULL,
    jenis ENUM('jasa', 'sparepart') NOT NULL,
    harga DECIMAL(12,2) NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (id_service) REFERENCES service(id_service)
);

-- Table Mekanik
CREATE TABLE mekanik (
    id_mekanik INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    spesialisasi ENUM('mobil', 'motor', 'umum') NOT NULL,
    no_telp VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif'
);

-- Table Penugasan
CREATE TABLE penugasan (
    id_penugasan INT AUTO_INCREMENT PRIMARY KEY,
    id_service INT,
    id_mekanik INT,
    catatan TEXT,
    FOREIGN KEY (id_service) REFERENCES service(id_service),
    FOREIGN KEY (id_mekanik) REFERENCES mekanik(id_mekanik)
);

-- Table Pembayaran
CREATE TABLE pembayaran (
    id_pembayaran INT AUTO_INCREMENT PRIMARY KEY,
    id_service INT,
    metode ENUM('tunai', 'transfer', 'kredit') NOT NULL,
    jumlah DECIMAL(12,2) NOT NULL,
    tanggal DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('lunas', 'dp', 'belum') NOT NULL,
    FOREIGN KEY (id_service) REFERENCES service(id_service)
);

-- Table Inventaris
CREATE TABLE inventaris (
    id_sparepart INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    merk VARCHAR(50),
    stok INT DEFAULT 0,
    harga_beli DECIMAL(12,2) NOT NULL,
    harga_jual DECIMAL(12,2) NOT NULL,
    minimal_stok INT DEFAULT 5,
    lokasi VARCHAR(50)
);