require('dotenv').config();
const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Add Room
app.post('/add-room', (req, res) => {
  const { room_number, type, price } = req.body;
  db.query(
    "INSERT INTO rooms (room_number, type, price) VALUES (?, ?, ?)",
    [room_number, type, price],
    err => {
      if (err) return res.send("Error adding room");
      res.send("Room added successfully!");
    }
  );
});

// Add Guest
app.post('/add-guest', (req, res) => {
  const { name, email, phone } = req.body;
  db.query(
    "INSERT INTO guests (name, email, phone) VALUES (?, ?, ?)",
    [name, email, phone],
    err => {
      if (err) return res.send("Error adding guest");
      res.send("Guest added successfully!");
    }
  );
});

// Make Booking
app.post('/book-room', (req, res) => {
  const { guest_id, room_id, check_in, check_out } = req.body;
  db.query(
    "INSERT INTO bookings (guest_id, room_id, check_in, check_out) VALUES (?, ?, ?, ?)",
    [guest_id, room_id, check_in, check_out],
    err => {
      if (err) return res.send("Error making booking");
      res.send("Booking successful!");
    }
  );
});

// View All Bookings (Table Format)
app.get('/api/bookings', (req, res) => {
  const query = `
    SELECT b.booking_id, g.name AS guest_name, g.email, g.phone,
           r.room_number, r.type AS room_type, r.price,
           b.check_in, b.check_out
    FROM bookings b
    JOIN guests g ON b.guest_id = g.guest_id
    JOIN rooms r ON b.room_id = r.room_id
    ORDER BY b.booking_id
  `;
  db.query(query, (err, results) => {
    if (err) return res.send("Error fetching bookings");
    res.json(results);
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});