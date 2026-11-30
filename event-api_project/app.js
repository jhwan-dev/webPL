const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
const db = require("./db"); //db.js에서 sqlite 객체 가져오기

app.get("/", (req, res) => {
    res.send("Express 서버 실행 성공");
});

app.get("/movies", (req, res) => {
    const movies = db.prepare("SELECT * FROM movies").all();
    res.json(movies);
});

app.get("/movies/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 영화번호를 입력하세요"
        });
    }
    const event = db.prepare("SELECT * FROM movies WHERE id=?").get(id);
    if (!event) {
        return res.status(404).json({
            message: "영화를 찾을 수 없습니다."
        });
    }
    res.json(event);
});

app.post("/movies", (req, res) => {
    const { title, runtime} = req.body || {};
    if (typeof title !== "string" || title.trim() === "" ||
        !Number.isSafeInteger(runtime) || runtime <= 0) {
        return res.status(400).json({
            message: "올바른 영화정보를 등록하세요"
        });
    }
    const insert = db.prepare("INSERT INTO movies(title, runtime) VALUES(?, ?)");
    const result = insert.run(title.trim(), runtime);
    res.status(201).json({
        id: result.lastInsertRowid,
        title: title.trim(),
        runtime: runtime
    });
});

app.put("/movies/:id",(req,res)=>{
    const id=Number(req.params.id);
    const {title, runtime}=req.body || {};
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 영화 번호를 입력하세요"
        });
    }
    if (typeof title !== "string" || title.trim() === "" ||
        !Number.isSafeInteger(runtime) || runtime <= 0) {
        return res.status(400).json({
            message: "올바른 영화정보를 등록하세요"
        });
    }
    const update=db.prepare("UPDATE movies SET title=?, runtime=? WHERE id=?");
    const result=update.run(title.trim(),runtime,id);
    if(result.changes===0){
        return res.status(404).json({
            message : "영화를 찾을 수 없어요"
        });
    }
    const event = db.prepare("SELECT * FROM movies WHERE id=?").get(id);
    res.status(200).json(event);
})

app.delete("/movies/:id",(req,res)=>{
    const id=Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 영화 번호를 입력하세요"
        });
    }
    const remove=db.prepare("DELETE FROM movies where id=?");
    const result=remove.run(id);
    if(result.changes===0){
        return res.status(404).json({
            message : "영화를 찾을 수 없어요"
        });
    }
    res.status(200).json({
        message:"성공적으로 삭제했어요"
    });
})

app.listen(PORT, () => {
    console.log(`서버실행 성공 :${PORT}`);
});