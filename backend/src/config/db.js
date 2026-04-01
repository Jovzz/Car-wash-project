import mysql from "mysql2";

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"CWSMS"
});

db.connect((err) => {
    if(err) console.log(err);
    else console.log("DB connected")
});

export default db;

