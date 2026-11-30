// node:sqlite : node제공하는 sqlite 모듈
// {}구조 분해 할당: DatabaseSync 속성만 꺼내 변수에 저장하겠다.
const {DatabaseSync}=require("node:sqlite");
const db= new DatabaseSync("events.db");
console.log("db연결 성공");
db.exec(`
    CREATE TABLE IF NOT EXISTS events(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    capacity INTEGER NOT NULL
    )
    `);
console.log("SQLite 테이블 생성 성공");
module.exports=db;
//현재 프로젝트의 db.js에서 내보내 다른 곳에서 사용할 수 있도록 역할