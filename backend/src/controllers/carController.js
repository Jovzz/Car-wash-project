import db from "../config/db.js";

export const addCar = (req, res) => {
  const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;

  db.query(
    "INSERT INTO Car VALUES (?, ?, ?, ?, ?)",
    [PlateNumber, CarType, CarSize, DriverName, PhoneNumber],
    (err) => {
      if (err) return res.send(err);
      res.send("Car added");
    }
  );
};