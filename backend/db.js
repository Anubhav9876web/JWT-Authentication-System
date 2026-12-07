
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password16312709",
    database: "jwt_auth"
});

module.exports = connection;
