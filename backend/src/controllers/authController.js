import db from "../config/db.js";

export const register = (req,res) =>{
    const {username,password } = req.body;

    db.query(
        "INSERT INTO users (username,password) VALUES (?,?)",
        [username,password],
        (err)=>{
            if(err) return res.send(err);
             res.send("User registered successfully");
        }
    );
}

export const login = (req,res) =>{
    const {username,password} = req.body;

    db.query(
        "SELECT * FROM users WHERE username = ? AND password = ?",
        [username,password],
        (err,result)=>{
            if(result.length > 0)
                res.send("Login successful");
              else res.send("Invalid username or password");
        }
    );
};