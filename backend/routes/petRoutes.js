const express = require('express');
const Pet = require('../models/Pet');
const upload = require('../middleware/upload');


const router = express.Router();

/**
 * POST /api/pets
 * Yeni pet (ilan) ekleme
 */
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { owner, name, type, age, gender, description } = req.body;

    if (!owner || !name || !type || age === undefined) {
      return res.status(400).json({ message: 'Required fields are missing' });
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

    const pet = new Pet({
      owner,
      name,
      type,
      age,
      gender,
      description,
      image: imagePath,
    });

    await pet.save();

    res.status(201).json({ message: 'Pet added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/**
 * GET /api/pets
 * Tüm ilanlar (public)
 */
router.get('/', async (req, res) => {
  try {
    const pets = await Pet.find()
      .populate('owner', 'name city email phone');

    return res.json(pets);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch pets' });
  }
});

/**
 * GET /api/pets/user/:userId
 * Kullanıcıya ait ilanlar (dashboard)
 */
router.get('/user/:userId', async (req, res) => {
  try {
    const pets = await Pet.find({ owner: req.params.userId });
    return res.json(pets);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch user pets' });
  }
});

/**
 * DELETE /api/pets/:id
 * İlan silme
 */
router.delete('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    await pet.deleteOne();
    return res.json({ message: 'Pet deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Delete failed' });
  }
});

module.exports = router;
