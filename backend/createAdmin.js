
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

async function createAdmin() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const name = "Admin";
    const email = "admin@zmart.com";
    const password = "ChangeVivek11";

    const hashedPassword = await bcrypt.hash(password, 10);

    const [existing] = await connection.query(
      "SELECT user_id FROM users WHERE email = ?",
      [email]
    );
if (existing.length > 0) {
  await connection.query(
    "UPDATE users SET password_hash = ? WHERE email = ?",
    [hashedPassword, email]
  );

  console.log("Admin password updated successfully!");
  return;
}
    await connection.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES (?, ?, ?)`,
      [name, email, hashedPassword]
    );

    console.log("Admin account created successfully!");
    console.log("Email:", email);
    console.log("Change the temporary password before using the app.");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    if (connection) await connection.end();
  }
}

createAdmin();
