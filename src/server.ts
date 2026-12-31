import { Pool } from "pg";
import express, {
  json,
  type Application,
  type Request,
  type Response,
} from "express";
import multer from "multer";
import config from "./config/index.js";

const app: Application = express();
const upload = multer();
const port = config.port;

app.use(express.json(), express.text(), express.urlencoded(), upload.none());

const pool = new Pool({
  connectionString: config.connection_string,
});

console.log(pool);
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      age INT,
      is_Active BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT NOW(), 
      updated_at TIMESTAMP DEFAULT NOW()
      );
       `);
    console.log("Database conntected!!");
  } catch (error) {
    console.log(error);
  }
};

initDB();

app.get("/", (req: Request, res: Response) => {
  //   res.send("This is root route.");
  res.status(200).json({
    success: true,
    message: "This is root route.",
    author: "Frz",
  });
});

app.post("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const { name, email, password, age } = body;
    const result = await pool.query(
      `
     INSERT INTO users (name, email, password, age) VALUES ($1, $2, $3, $4) RETURNING *
    `,
      [name, email, password, age],
    );

    res.status(201).json({
      success: true,
      message: "User created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`

    SELECT * FROM users
    
    `);

    res.status(200).json({
      success: true,
      message: "Users is retrived!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
        SELECT * FROM users
        WHERE id=$1
        `,
      [id],
    );

    console.log(result);

    if (result.rowCount === 1) {
      res.status(200).json({
        success: true,
        message: "User retrived successfully!",
        data: result.rows[0],
      });
    } else if (result.rowCount === 0) {
      res.status(400).json({
        success: false,
        message: "User not found!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, password, age, is_Active } = req.body;
    const result = await pool.query(
      `
      UPDATE users
      SET 
      name = COALESCE($1, name),
      email = COALESCE($2, email),
      password = COALESCE($3, password),
      age = COALESCE($4, age),
      is_Active = COALESCE($5, is_Active),
      updated_at = NOW()
      WHERE id = $6 RETURNING *

      `,
      [
        name ?? null,
        email ?? null,
        password ?? null,
        age ?? null,
        is_Active ?? null,
        id ?? null,
      ],
    );

    console.log(result);
    if (result.rowCount === 1) {
      res.status(200).json({
        success: true,
        message: "The users details updated successfully!",
        data: result.rows[0],
      });
    } else if (result.rowCount === 0) {
      res.status(400).json({
        success: false,
        message: "User not found!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
    DELETE FROM users WHERE id = $1`,
      [id],
    );

    if (result.rowCount === 1) {
      res.status(200).json({
        success: true,
        message: "User Deleted successfully!",
      });
    } else if (result.rowCount === 0) {
      res.status(400).json({
        success: false,
        message: "User not found!",
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.listen(port, () => {
  console.log(`The express server is running on port ${port}`);
});
