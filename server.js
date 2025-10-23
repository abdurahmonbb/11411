const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const User = require('./user.model');

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MongoDB ulanishi
mongoose.connect('mongodb+srv://abdurahmonabduvarisov_db_user:q4Z16oPszJ5eZ0dp@cluster0.gij5pxp.mongodb.net/')
  .then(() => console.log('✅ MongoDB ulandi'))
  .catch(err => console.error('❌ Mongo xatolik:', err));

// 🔹 LOGIN (asosiy qism)
app.post('/login', async (req, res) => {
  try {
    const { fullname, age, isMarried } = req.body;

    if (!fullname || !age || isMarried === undefined) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const existingUser = await User.findOne({ fullname, age, isMarried });

    if (existingUser) {
      return res.status(200).json({ message: "Bunday akkaunt allaqachon mavjud ❗" });
    }

    const newUser = new User({ fullname, age, isMarried });
    await newUser.save();

    res.status(201).json({ message: "Foydalanuvchi muvaffaqiyatli ro‘yxatdan o‘tdi ✅", user: newUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Serverda xatolik yuz berdi" });
  }
});

// 🔹 Oddiy CRUD
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User topilmadi' });
  res.json(user);
});

app.post('/users', async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/users/:id', async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'User topilmadi' });
  res.json(updated);
});

app.delete('/users/:id', async (req, res) => {
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'User topilmadi' });
  res.json({ message: 'User o‘chirildi ✅' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server ${PORT}-portda ishlayapti`));
