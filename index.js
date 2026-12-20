const express = require("express");
const pool = require("./src/db");

const PORT = 3000;

const app = express();

async function checkConnection(){
    try{
        const [result] =await pool.query("SELECT 1")
        console.log("DB connected")
        return result

    }catch(err){
        console.log(err)

    }
}

checkConnection()

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Express server connected");
});
