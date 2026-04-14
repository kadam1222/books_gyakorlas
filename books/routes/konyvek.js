const konyvekController = require("../controller/konyvekcontroller")

var express = require("express")
var router = express.Router()

router.get("/books", konyvekController.Getall)
router.get("/books/:id", konyvekController.getById)
router.post("/books", konyvekController.create)
router.put("/books/:id",konyvekController.update)
router.delete("/books/:id", konyvekController.delete)

module.exports = router
