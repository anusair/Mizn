import pool from "../../config/db.js";

// adding a reading for a new plant
const add = async (plant_id: number, moisture: number) => {
  const result = await pool.query(
    `
    INSERT INTO sensor_readings (plant_id , moisture)
    VALUES ($1 , $2)
    RETURNING *;
    `,
    [plant_id, moisture]
  );
  return result.rows[0];
};

// update the reading for an existing plant.
const update = async (plant_id: number, newMoisture: number) => {};

const addOrUpdate = async (plant_id: number, moisture: number) => {};

export default { add };
