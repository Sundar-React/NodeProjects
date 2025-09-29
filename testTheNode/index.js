import path from "path";
import express from "express";
import multer from "multer";

const app = express();
const PORT = 8000;

const storage = multer.diskStorage({
    destination:  (req, file, cb) =>  cb(null, './uploads'),
    filename:  (req, file, cb) =>   cb(null, `${Date.now()}-${file.originalname}`)
})
  
const upload = multer({ storage })
  
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended:false }));

app.get("/", (req,res) => {
    return res.render("Hello");
});

app.post("/upload", upload.single("profileImage"), (req,res) => {
    console.log(req.file);
    return res.redirect("/");
})

app.listen(PORT, () => console.log('Server started at port:8000 '))