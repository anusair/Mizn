import pool from "../../config/db.js";

const findAll = async () => {
  const result = await pool.query("SELECT * FROM plants;");
  return result.rows;
};

const create = async (name: string, location: string) => {
  const result = await pool.query(
    `
    INSERT INTO plants (name , location)
    VALUES ($1 , $2)
    RETURNING *;
    `,
    [name, location]
  );
  return result.rows[0];
};

const findById = async (id: number) => {
  const result = await pool.query(
    `SELECT * FROM plants
      WHERE id = $1; 
    `,
    [id]
  );

  return result.rows[0];
};

const update = async (id: number, newName: string) => {
  const result = await pool.query(
    `
      UPDATE plants
        SET name = $2 
        WHERE id = $1
      RETURNING *;
    `,
    [id, newName]
  );
  return result.rows[0];
};

const getWithInfo = async (id?: number) => {
  let variables = [];
  console.log("getWithInfo called with id:", id);
  let query = `
  SELECT 
    p.id,
    p.name,
    p.location,
    sr.moisture,
    sr.created_at,
    sr.updated_at
  FROM plants p
  LEFT JOIN LATERAL (
    SELECT moisture , created_at , updated_at
    FROM sensor_readings
    WHERE plant_id = p.id
    ORDER BY created_at DESC, id DESC
    LIMIT 1
  ) sr ON true
  `;

  if (id) {
    query += ` WHERE p.id = $1`;
    variables.push(id);
  }

  const result = await pool.query(query, variables);

  console.log("after processing: " , result.rows)
  if (id) return result.rows[0] || null;
  console.log("after processing: " , result.rows[0])
  
  return result.rows;
};

export default { findAll, create, findById, update, getWithInfo };
