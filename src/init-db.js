const pool = require("./db");
async function initDatabase() {
  try {
    await pool.query("CREATE DATABASE IF NOT EXISTS retail_store");
    await pool.query(`CREATE TABLE IF NOT EXISTS retail_store.Suppliers (
        SupplierID INT PRIMARY KEY AUTO_INCREMENT,
        SupplierName VARCHAR(100),
        ContactNumber VARCHAR(20)
        
        )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS retail_store.Products(
        ProductID INT PRIMARY KEY AUTO_INCREMENT,
        ProductName VARCHAR(100),
        Price DECIMAL(7,2),
        StockQuantity INT,
        SupplierID INT,
        FOREIGN KEY (SupplierID) REFERENCES retail_store.Suppliers(SupplierID)
        
        )`);

    await pool.query(`CREATE TABLE IF NOT EXISTS retail_store.Sales (
        SaleID INT PRIMARY KEY AUTO_INCREMENT,
        ProductID INT,
        QuantitySold INT,
        SaleDate DATE,
        FOREIGN KEY(ProductID) REFERENCES retail_store.Products(ProductID)
        )`);
    console.log("retail_store db is ready.");
  } catch (err) {
    console.log(err);
  }
}

initDatabase();
