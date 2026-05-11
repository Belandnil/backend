const db = require("../config/db");
const bcrypt = require("bcrypt");

//  CREATE USER
exports.createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // hash password BEFORE saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "User created",
      userId: result.insertId
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
//GET USERS
exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.query("SELECT * FROM users");

    res.json({
      success: true,
      data: users
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
//GET USERS BY ID
exports.getUserById = async (req, res) => {
  try {
    const [user] = await db.query(
      "SELECT * FROM users WHERE id = ?",
      [req.params.id]
    );

    if (user.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      data: user[0]
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
//UPDSTE USERS
exports.updateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    await db.query(
      "UPDATE users SET name=?, email=?, password=? WHERE id=?",
      [name, email, password, req.params.id]
    );

    res.json({
      success: true,
      message: "User updated"
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
//DELETE USERS
exports.deleteUser = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM users WHERE id=?",
      [req.params.id]
    );

    res.json({
      success: true,
      message: "User deleted"
    });
    
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
 