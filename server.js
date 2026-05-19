const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Serve the frontend static files
app.use(express.static(__dirname));

// Initialize DB if it doesn't exist
async function initDB() {
    try {
        await fs.access(DB_FILE);
    } catch {
        const initialData = {
            upbjjList: [
                { id: 1, nama: "UPBJJ Jakarta", kategori: ["BMP", "Non-BMP", "Multimedia"] },
                { id: 2, nama: "UPBJJ Makassar", kategori: ["BMP", "Non-BMP"] },
                { id: 3, nama: "UPBJJ Surabaya", kategori: ["BMP", "Referensi"] },
                { id: 4, nama: "UPBJJ Bandung", kategori: ["BMP", "Non-BMP", "Praktek"] },
                { id: 5, nama: "UPBJJ Medan", kategori: ["BMP", "Multimedia"] }
            ],
            bahanAjar: [
                { id: 1, kode: "EKMA4216", judul: "Manajemen Keuangan", kategori: "BMP", upbjj: "UPBJJ Jakarta", lokasiRak: "A-101", qty: 45, safety: 20, harga: 45000, catatanHTML: "<i>Stok aman untuk semester ini.</i>" },
                { id: 2, kode: "PAUD4401", judul: "Perkembangan Anak Usia Dini", kategori: "BMP", upbjj: "UPBJJ Bandung", lokasiRak: "B-205", qty: 8, safety: 15, harga: 55000, catatanHTML: "<b>Perlu re-stock segera!</b>" },
                { id: 3, kode: "BIOL4211", judul: "Mikrobiologi Dasar", kategori: "BMP", upbjj: "UPBJJ Makassar", lokasiRak: "C-302", qty: 0, safety: 10, harga: 60000, catatanHTML: "<span style='color:red'>Habis total.</span>" },
                { id: 4, kode: "ASIP4301", judul: "Pengantar Ilmu Komunikasi", kategori: "BMP", upbjj: "UPBJJ Surabaya", lokasiRak: "D-410", qty: 120, safety: 30, harga: 40000, catatanHTML: "Tersedia melimpah." },
                { id: 5, kode: "MKDU4110", judul: "Bahasa Indonesia", kategori: "Non-BMP", upbjj: "UPBJJ Jakarta", lokasiRak: "E-101", qty: 15, safety: 15, harga: 35000, catatanHTML: "Pas sesuai batas safety." },
                { id: 6, kode: "IPEM4330", judul: "Statistik Sosial", kategori: "BMP", upbjj: "UPBJJ Medan", lokasiRak: "F-102", qty: 3, safety: 10, harga: 50000, catatanHTML: "Stok menipis kritis." }
            ],
            paketList: [
                { kodePaket: "PKT-FE-01", namaPaket: "Paket Ekonomi FE", harga: 150000, isiPaket: ["EKMA4216 (Manajemen Keuangan)", "MKDU4110 (Bahasa Indonesia)"] },
                { kodePaket: "PKT-FKIP-02", namaPaket: "Paket Lengkap FKIP", harga: 320000, isiPaket: ["PAUD4401 (Perkembangan Anak Usia Dini)", "MKDU4110 (Bahasa Indonesia)", "BIOL4211 (Mikrobiologi Dasar)"] },
                { kodePaket: "PKT-FHISIP-03", namaPaket: "Paket Sosial FHISIP", harga: 200000, isiPaket: ["ASIP4301 (Pengantar Ilmu Komunikasi)", "IPEM4330 (Statistik Sosial)"] }
            ],
            trackingHistory: [],
            sequence: 1
        };
        await fs.writeFile(DB_FILE, JSON.stringify(initialData, null, 2));
    }
}
initDB();

// Read DB helper
async function readDB() {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
}

// Write DB helper
async function writeDB(data) {
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

// REST API Endpoints

// 1. Get all UPBJJ
app.get('/api/upbjj', async (req, res) => {
    try {
        const db = await readDB();
        res.json(db.upbjjList);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data UPBJJ" });
    }
});

// 2. Get all Bahan Ajar
app.get('/api/bahan-ajar', async (req, res) => {
    try {
        const db = await readDB();
        res.json(db.bahanAjar);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data Bahan Ajar" });
    }
});

// 3. Add new Bahan Ajar
app.post('/api/bahan-ajar', async (req, res) => {
    try {
        const db = await readDB();
        const newItem = { 
            ...req.body, 
            id: Date.now() 
        };
        db.bahanAjar.push(newItem);
        await writeDB(db);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "Gagal menambahkan data Bahan Ajar" });
    }
});

// 4. Update Bahan Ajar
app.put('/api/bahan-ajar/:id', async (req, res) => {
    try {
        const db = await readDB();
        const id = parseInt(req.params.id);
        const index = db.bahanAjar.findIndex(item => item.id === id);
        
        if (index !== -1) {
            db.bahanAjar[index] = { ...db.bahanAjar[index], ...req.body };
            await writeDB(db);
            res.json(db.bahanAjar[index]);
        } else {
            res.status(404).json({ message: 'Data tidak ditemukan' });
        }
    } catch (error) {
        res.status(500).json({ message: "Gagal mengupdate data" });
    }
});

// 5. Get all Paket (for tracking)
app.get('/api/paket', async (req, res) => {
    try {
        const db = await readDB();
        res.json(db.paketList || []);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data paket" });
    }
});

// 6. Tracking Data
app.get('/api/tracking', async (req, res) => {
    try {
        const db = await readDB();
        res.json({
            history: db.trackingHistory || [],
            sequence: db.sequence || 1
        });
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data tracking" });
    }
});

app.post('/api/tracking', async (req, res) => {
    try {
        const db = await readDB();
        if(!db.trackingHistory) db.trackingHistory = [];
        db.trackingHistory.unshift(req.body);
        if(!db.sequence) db.sequence = 1;
        db.sequence++;
        await writeDB(db);
        res.status(201).json({ message: "Berhasil", sequence: db.sequence });
    } catch (error) {
        res.status(500).json({ message: "Gagal menyimpan data tracking" });
    }
});

// Redirect root to tracking.html or index.html if needed
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
