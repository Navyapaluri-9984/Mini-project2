const router=require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  addTask,
  getTask,
  deleteTask
}=require("../controllers/taskController");


router.post("/", auth, addTask);
router.get("/", auth, getTask);
router.delete("/:id", auth, deleteTask);


module.exports=router;