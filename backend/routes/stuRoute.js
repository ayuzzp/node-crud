const express= require("express")
const route=express.Router();
const stuController= require("../controllers/stuController")

route.post("/save", stuController.stuSave)
route.get("/display",stuController.stuDisplay);
route.delete("/delete/:id", stuController.dataDelete);


module.exports= route;