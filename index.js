const express = require("express");
const pool = require("./src/db");
const PORT = 3000;
const app = express();

async function checkConnection() {
  try {
    const [result] = await pool.query("SELECT 1");
    console.log("DB connected");
    return result;
  } catch (err) {
    console.log(err);
  }
}

checkConnection();

app.use(express.json());
app.post("/suppliers", async (req, res) => {
  if (req?.body) {
    const { SupplierName, ContactNumber } = req?.body;
    await pool.execute(
      `INSERT INTO retail_store.Suppliers (SupplierName, ContactNumber)
       VALUES
       (?,?)
       `,
      [SupplierName, ContactNumber],
    );
    res.json({ SupplierName, ContactNumber });
    return;
  }
  res.json({ message: "sorry something went wrong." });
});

app.get("/suppliers", async (req, res) => {
  const [result] = await pool.execute("SELECT * FROM retail_store.Suppliers");
  res.json({ result });
});

app.put("/suppliers/:id", async (req, res) => {
  if (req?.params?.id) {
    const [result] = await pool.execute(
      `SELECT * FROM retail_store.Suppliers 
      WHERE SupplierID = ?`,
      [req?.params?.id],
    );

    if (result.length) {
      await pool.execute(
        `UPDATE retail_store.Suppliers 
          SET SupplierName = ?,
          ContactNumber = ? 
          WHERE SupplierID = ?`,
        [req?.body?.SupplierName, req?.body?.ContactNumber, req?.params?.id],
      );
      res.json({
        message: `Supplier Record with ID :${req?.params?.id} updated successfully.`,
      });
      return;
    }
    res.status(404).json({
      message: `Supplier Record with ID :${req?.params?.id} not existed.`,
    });
    return;
  }
  res.json({ message: "Add Supplier Record ID number with you request." });
});
app.delete("/suppliers/:id", async (req, res) => {
  if (req?.params?.id) {
    const [result] = await pool.execute(
      `SELECT * FROM retail_store.Suppliers 
      WHERE SupplierID = ?`,
      [req?.params?.id],
    );

    if (result.length) {
      await pool.execute(
        `DELETE FROM retail_store.Suppliers 
          WHERE SupplierID = ?`,
        [ req?.params?.id],
      );
      res.json({
        message: `Supplier Record with ID :${req?.params?.id} deleted successfully.`,
      });
      return;
    }
    res.status(404).json({
      message: `Supplier Record with ID :${req?.params?.id} not existed.`,
    });
    return;
  }
  res.json({ message: "Add Supplier Record ID number with you request." });
});
app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Express server connected");
});
