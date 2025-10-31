const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

// POST /signup
router.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // 1️⃣ Check if author already exists
    const existingAuthor = await prisma.author.findUnique({
      where: { email },
    });

    if (existingAuthor) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // 2️⃣ Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3️⃣ Create the new author
    const author = await prisma.author.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
    });

    // 4️⃣ Return author info (without password)
    res.status(201).json({
      message: 'Author registered successfully',
      author: {
        id: author.id,
        username: author.username,
        email: author.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
