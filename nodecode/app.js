import {express} from "express";
import { bodyParser }  from "body-parser";
import { cors } from "cors";
import  crudRouter  from "./src/routes/bookRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));



app.use('/crud', crudRouter);

 app.listen(3001, ()=> {
    console.log("running on port 3001")
});