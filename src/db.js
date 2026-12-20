const mysql = require("mysql2/promise");
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  waitForConnections: true,
  connectionLimit: 4,
  queueLimit: 0,
});

module.exports = pool;
