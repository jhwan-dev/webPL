const db=require("./db");

const insert=db.prepare("INSERT INTO movies(title, runtime) VALUES(?,?)");
insert.run("쇼생크탈출", 145);
insert.run("파이트클럽", 131);
console.log("등록완료")