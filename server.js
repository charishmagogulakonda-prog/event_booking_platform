const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

const JWT_SECRET = "super_secret_key"; // keep same everywhere

// =========================
// REGISTER
// =========================
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    res.json({
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// LOGIN
// =========================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// GET EVENTS
// =========================
app.get("/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        user: true,
      },
    });

    res.json(events);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// CREATE EVENT
// =========================
app.post("/events", async (req, res) => {
  try {
    const { title, description, location, date, price, userId } = req.body;

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location,
        date: new Date(date),
        price: Number(price),
        userId,
      },
    });

    res.json(event);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// BOOK EVENT
// =========================
app.post("/book", async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    if (!userId || !eventId) {
      return res.status(400).json({ message: "Missing data" });
    }

    // check duplicate booking
    const existingBooking = await prisma.booking.findFirst({
      where: {
        userId,
        eventId,
      },
    });

    if (existingBooking) {
      return res.status(400).json({ message: "Already booked this event" });
    }

    const booking = await prisma.booking.create({
      data: {
        userId,
        eventId,
      },
      include: {
        user: true,
        event: true,
      },
    });

    res.json({
      message: "Event booked successfully",
      booking,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// =========================
// SERVER START
// =========================
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});