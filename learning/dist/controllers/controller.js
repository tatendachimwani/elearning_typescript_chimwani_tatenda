import { AdminController } from "./adminController";
import { CoursesController } from "./courseController";
import { InstructorController } from "./instructorController";
import { StudentController } from "./studentController";
document.addEventListener("DOMContentLoaded", () => {
    new AdminController().init();
    new CoursesController().init();
    new InstructorController().init();
    new StudentController().init();
});
//# sourceMappingURL=controller.js.map