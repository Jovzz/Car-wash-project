import db from "../config/db.js";


export const addService = (req, res) => {
  const { ServiceDate, PlateNumber, PackageNumber } = req.body;

  const sql = "INSERT INTO ServicePackage (ServiceDate, PlateNumber, PackageNumber) VALUES (?, ?, ?)";

  db.query(sql, [ServiceDate, PlateNumber, PackageNumber], (err) => {
    if (err) return res.send(err);
    res.send("Service added");
  });
};

export const getServices = (req, res) => {
  const sql = "SELECT * FROM ServicePackage";

  db.query(sql, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

export const updateService = (req, res) => {
  const { id } = req.params;
  const { ServiceDate, PlateNumber, PackageNumber } = req.body;

  const sql = "UPDATE ServicePackage SET ServiceDate=?, PlateNumber=?, PackageNumber=? WHERE RecordNumber=?";

  db.query(sql, [ServiceDate, PlateNumber, PackageNumber, id], (err) => {
    if (err) return res.send(err);
    res.send("Service updated");
  });
};

export const deleteService = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM ServicePackage WHERE RecordNumber=?";

  db.query(sql, [id], (err) => {
    if (err) return res.send(err);
    res.send("Service deleted");
  });
};