import db from "../config/db.js";

export const addPayment = (req, res) => {
  const { AmountPaid, PaymentDate, RecordNumber } = req.body;

  db.query(
    "INSERT INTO Payment (AmountPaid, PaymentDate, RecordNumber) VALUES (?, ?, ?)",
    [AmountPaid, PaymentDate, RecordNumber],
    (err) => {
      if (err) return res.send(err);
      res.send("Payment added");
    }
  );
};