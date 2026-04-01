import db from "../config/db.js";

export const addPackage = (req, res) => {
  const { PackageName, PackageDescription, PackagePrice } = req.body;

  db.query(
    "INSERT INTO Package (PackageName, PackageDescription, PackagePrice) VALUES (?, ?, ?)",
    [PackageName, PackageDescription, PackagePrice],
    (err) => {
      if (err) return res.send(err);
      res.send("Package added");
    }
  );
};