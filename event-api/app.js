const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
const db = require("./db"); //db.js에서 sqlite 객체 가져오기

app.get("/", (req, res) => {
    res.send("Express 서버 실행 성공");
});

app.get("/events", (req, res) => {
    const events = db.prepare("SELECT * FROM events").all();
    res.json(events);
});

app.get("/events/:id", (req, res) => {
    const id = Number(req.params.id); //events/1 요청이 들어오면 Express는 URL의 1의 req.params.id로 전달
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 행사 번호를 입력하세요"
        });
    }
    const event = db.prepare("SELECT * FROM events WHERE id=?").get(id);
    if (!event) {
        return res.status(404).json({
            message: "행사를 찾을 수 없습니다."
        });
    }
    res.json(event);
});

app.post("/events", (req, res) => {
    const { title, capacity } = req.body || {};
    if (typeof title !== "string" || title.trim() === "" ||
        !Number.isSafeInteger(capacity) || capacity <= 0) {
        return res.status(400).json({
            message: "올바른 행사정보를 등록하세요"
        });
    }
    const insert = db.prepare("INSERT INTO events(title, capacity) VALUES(?, ?)");
    const result = insert.run(title.trim(), capacity);
    res.status(201).json({
        id: result.lastInsertRowid,
        title: title.trim(),
        capacity: capacity
    });
});

app.put("/events/:id",(req,res)=>{
    const id=Number(req.params.id);
    const {title, capacity}=req.body || {};
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 행사 번호를 입력하세요"
        });
    }
    if (typeof title !== "string" || title.trim() === "" ||
        !Number.isSafeInteger(capacity) || capacity <= 0) {
        return res.status(400).json({
            message: "올바른 행사정보를 등록하세요"
        });
    }
    const update=db.prepare("UPDATE events SET title=?, capacity=? WHERE id=?");
    const result=update.run(title.trim(),capacity,id);
    if(result.changes===0){
        return res.status(404).json({
            message : "행사를 찾을 수 없어요"
        });
    }
    const event = db.prepare("SELECT * FROM events WHERE id=?").get(id);
    res.status(200).json(event);
})

app.delete("/events/:id",(req,res)=>{
    const id=Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) { //암기x
        return res.status(400).json({
            message: "올바른 행사 번호를 입력하세요"
        });
    }
    const remove=db.prepare("DELETE FROM events where id=?");
    const result=remove.run(id);
    if(result.changes===0){
        return res.status(404).json({
            message : "행사를 찾을 수 없어요"
        });
    }
    res.status(200).json({
        message:"성공적으로 삭제했어요"
    });
})

app.listen(PORT, () => {
    console.log(`서버실행 성공 :${PORT}`);
});