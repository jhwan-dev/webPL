const db=require("./db");

const insert=db.prepare("INSERT INTO events(title, capacity) VALUES(?,?)");
insert.run("웹개발특강", 30);
insert.run("C프로그래밍", 10);
console.log("등록완료")