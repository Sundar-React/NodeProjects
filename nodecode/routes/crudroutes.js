var express = require("express");
var crudController = require("../controllers/crudcontroller");
var router = express.Router();

// curd form route
router.get("/form", crudController.crudForm);

// create data route
router.post("/create", crudController.createCrud);

// display data route
router.delete("/delete/:id", crudController.deleteByIdCrud);

 //edit data route
 router.post('/insert', crudController.InsertCrud);

// update data route
router.put('/edit/:id', crudController.UpdateCrud);

// delete data route
//router.get("/delete/:id", crudController.deleteByIdCrud);

module.exports = router;
