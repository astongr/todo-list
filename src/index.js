import "./styles.css";
import { loadProjects } from "./storage.js";
import { createInbox } from "./projects.js";
import {
  displayProjects,
  displayTodos,
  setupProjectClicks,
  setupTodoClicks,
} from "./display.js";
import { setupProjectForm } from "./forms.js";

loadProjects();
createInbox();
displayProjects();
displayTodos();
setupProjectClicks();
setupTodoClicks();
setupProjectForm();
console.log("index.js loaded");
