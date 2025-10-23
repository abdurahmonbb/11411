app.post('/login', async (req, res) => {
  try {
    const { fullname, age, isMarried } = req.body;

    // 1️⃣ To‘ldirilgan ma'lumotlar tekshiruvi
    if (!fullname || !age || isMarried === undefined) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    // 2️⃣ Foydalanuvchi bazada bormi?
    const existingUser = await User.findOne({ fullname, age, isMarried });

    if (existingUser) {
      return res.status(200).json({ message: "Bunday akkaunt allaqachon mavjud ❗" });
    }

    // 3️⃣ Yangi foydalanuvchini saqlash
    const newUser = new User({ fullname, age, isMarried });
    await newUser.save();

    res.status(201).json({ message: "Foydalanuvchi muvaffaqiyatli ro‘yxatdan o‘tdi ✅", user: newUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Serverda xatolik yuz berdi" });
  }
});
