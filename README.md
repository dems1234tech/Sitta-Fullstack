<p align="center">
  <img src="assets/banner.png" alt="SITTA Banner" width="100%">
</p>

<h1 align="center">🚀 SITTA (Vue.js Edition)</h1>

<p align="center">
  <strong>Sistem Informasi Tiras & Transaksi Bahan Ajar</strong><br>
  <em>A Premium Inventory & Logistics Management System for Universitas Terbuka</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-2.7.14-4fc08d?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue.js">
  <img src="https://img.shields.io/badge/Universitas-Terbuka-005197?style=for-the-badge" alt="UT">
  <img src="https://img.shields.io/badge/Status-Tugas_Praktik_2-f0db4f?style=for-the-badge&logo=javascript&logoColor=323330" alt="Status">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</p>

---

## 📖 Overview

**SITTA (Vue.js Edition)** adalah evolusi dari sistem manajemen inventaris bahan ajar yang kini ditenagai oleh framework **Vue.js**. Proyek ini dikembangkan untuk memenuhi **Tugas Praktik 2 Mata Kuliah Pemrograman Berbasis Web**, dengan fokus pada transisi dari manipulasi DOM manual (Vanilla JS) menuju pendekatan **Data-Driven UI**.

Aplikasi ini mengusung estetika **Cinematic Dark Mode** dengan sentuhan **Glassmorphism**, memberikan pengalaman pengguna yang modern, bersih, dan premium.

---

## ✨ Key Features

### 📦 1. Reactive Inventory Management
*   **Live Data Sync**: Perubahan stok, penambahan item, dan penghapusan data terjadi secara instan berkat sistem reaktivitas Vue.
*   **Smart Status Logic**: Algoritma otomatis yang menentukan status stok:
    *   🟢 **Aman**: Stok di atas batas aman.
    *   🟡 **Menipis**: Stok mendekati batas minimum (Alert triggered).
    *   🔴 **Kosong**: Stok habis.
*   **Advanced Filtering**: Filter dinamis berdasarkan UPBJJ (Wilayah) dan Kategori (BMP/Non-BMP).

### 🚚 2. Dynamic Tracking & Logistics
*   **Intelligent DO Generation**: Sistem penomoran *Delivery Order* otomatis yang unik.
*   **Package Manifest**: Tampilan isi paket yang berubah secara dinamis sesuai kategori yang dipilih.
*   **Transaction History**: Pencatatan riwayat pengiriman yang tersimpan dalam state aplikasi yang persisten selama sesi berlangsung.

---

## 🛠️ Technology Stack

| Layer | Technology | Key Concept |
| :--- | :--- | :--- |
| **Core Framework** | Vue.js 2.7.14 (CDN) | Reaktivitas, Two-way Binding |
| **Styling** | Modern CSS3 | Glassmorphism, CSS Variables, Flex/Grid |
| **Icons** | FontAwesome 6.4 | Semantic Iconography |
| **Typography** | Google Fonts (Inter) | High Readability |
| **Logic** | ES6+ JavaScript | Computed Properties, Watchers, Methods |

---

## 🖼️ Visual Experience

> [!TIP]
> Desain ini dioptimalkan untuk resolusi Desktop dan Laptop dengan dukungan penuh terhadap browser modern.

| Inventory Dashboard | Tracking Interface |
| :---: | :---: |
| <img src="assets/inventory_mockup.png" width="400"> | <img src="assets/tracking_mockup.png" width="400"> |

---

## 📂 Project Structure

```bash
tugas2-vue-ut/
├── css/
│   └── style.css          # Design System & Cinematic Dark Theme
├── js/
│   ├── dataBahanAjar.js   # Sumber Data Statis (Initial State)
│   ├── stok-app.js        # Vue Logic: Inventory Management
│   └── tracking-app.js    # Vue Logic: Logistics & DO Tracking
├── index.html             # Main Dashboard / Portal
├── stok.html              # Inventory Management Page
└── tracking.html          # Registration & Tracking DO Page
```

---

## 🚀 Getting Started

1.  **Clone the Project**:
    ```bash
    git clone https://github.com/dems1234tech/SITTA-WEB.git
    ```
2.  **Open in Browser**:
    Cukup jalankan `index.html` menggunakan browser modern (Chrome/Edge direkomendasikan).
3.  **No Installation Required**:
    Proyek ini menggunakan Vue.js via CDN untuk memastikan kemudahan dalam proses penilaian tugas.

---

## 👨‍💻 Student Information

| Detail | Information |
| :--- | :--- |
| **Nama** | [Isi Nama Anda] |
| **NIM** | [Isi NIM Anda] |
| **UPBJJ** | Universitas Terbuka |
| **Mata Kuliah** | Pemrograman Berbasis Web |
| **Tugas** | Praktik 2 (Vue.js Implementation) |

---

<p align="center">
  <i>"Transforming Logistics through Modern Web Technology."</i><br>
  <strong>© 2026 Universitas Terbuka - Student Project</strong>
</p>
