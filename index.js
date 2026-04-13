const { Pool } = require("pg");
const { Signer } = require("@aws-sdk/rds-signer");
const dotenv = require("dotenv");
const express = require("express");
const app = express();
dotenv.config();

const signer = new Signer({
  hostname: process.env.AWS_HOST,
  port: process.env.AWS_PORT,
  region: process.env.AWS_REGION,
  username: process.env.AWS_USERNAME,
});

// console.log(
//   process.env.AWS_REGION,
//   process.env.AWS_HOST,
//   process.env.AWS_DB,
//   process.env.AWS_PORT,
//   process.env.AWS_USERNAME,
// );

const pool = new Pool({
  host: process.env.AWS_HOST,

  port: process.env.AWS_PORT,
  password: () => signer.getAuthToken(),
  user: process.env.AWS_USERNAME,
  database: process.env.AWS_DB,
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
});

// const fetchTable = async () => {
//   const { rows } = await pool.query("select * from api_food");
//   console.log(rows);
// };

// fetchTable();

app.get("/dishes", async (req, res) => {
  try {
    const { rows } = await pool.query("select * from api_food");
    // console.log(rows);
    res.status(200).json({
      dishes: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json("Internal server error");
  }
});

app.get("/users", async (req, res) => {
  try {
    const { rows } = await pool.query("select * from api_user");
    // console.log(rows);
    res.status(200).json({
      users: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json("Internal server error");
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App listening to port ${PORT}`);
});
