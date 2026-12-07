const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET semua item
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({ sukses: true, data: items });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// GET 1 item berdasarkan ID
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Item tidak ditemukan" });
    }
    res.json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }
});

// POST tambah item baru
router.post("/", async (req, res) => {
  try {
    const { nama, harga } = req.body;
    if (!nama || harga === undefined) {
      return res
        .status(400)
        .json({ sukses: false, pesan: "nama dan harga wajib diisi" });
    }
    const itemBaru = await Item.create({ nama, harga: Number(harga) });
    res.status(201).json({ sukses: true, data: itemBaru });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// PUT update item berdasarkan ID
router.put("/:id", async (req, res) => {
  try {
    const itemUpdate = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!itemUpdate) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Item tidak ditemukan" });
    }
    res.json({ sukses: true, data: itemUpdate });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// DELETE hapus item berdasarkan ID
router.delete("/:id", async (req, res) => {
  try {
    const itemHapus = await Item.findByIdAndDelete(req.params.id);
    if (!itemHapus) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Item tidak ditemukan" });
    }
    res.json({ sukses: true, pesan: "Item berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }
});

module.exports = router;