const express = require("express");
const router = express.Router({ mergeParams: true });

const controller = require("../controllers/collectionController");

router.get("/", controller.getAll);
router.post("/", controller.create);
router.put("/", controller.updateMany);

router.get("/:id", controller.getOne);
router.put("/:id", controller.updateOne);
router.delete("/:id", controller.deleteOne);

module.exports = router;