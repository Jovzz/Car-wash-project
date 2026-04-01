import db from "../config/db.js";

export const getReport = (req, res) => {
  const sql = `
    SELECT Car.PlateNumber,
           Package.PackageName,
           Package.PackageDescription,
           Payment.AmountPaid,
           Payment.PaymentDate
    FROM Payment
    JOIN ServicePackage ON Payment.RecordNumber = ServicePackage.RecordNumber
    JOIN Car ON ServicePackage.PlateNumber = Car.PlateNumber
    JOIN Package ON ServicePackage.PackageNumber = Package.PackageNumber
  `;

  db.query(sql, (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};