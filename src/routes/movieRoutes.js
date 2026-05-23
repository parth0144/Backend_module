import express from "express";

const router=express.Router();

router.get("/", (req, res) => {
    res.json({httpmethod:"get"});
});

router.put("/", (req, res) => {
    res.json({httpmethod:"put"});
});

router.post("/", (req, res) => {
    res.json({httpmethod:"post"});
});

router.delete("/", (req, res) => {
    res.json({httpmethod:"delete"});
});

export default router;