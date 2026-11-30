const {DatabaseSync}=require("node:sqlite");
const db= new DatabaseSync("movies.db");
console.log("db연결 성공");
db.exec(`
    CREATE TABLE IF NOT EXISTS movies(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    runtime INTEGER NOT NULL
    )
    `);
console.log("SQLite 테이블 생성 성공");
module.exports=db;
