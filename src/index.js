import "./styles.css";
import { loadProjects } from "./storage.js";
import { createInbox } from "./projects.js";
import {
  displayProjects,
  displayTodos,
  setupProjectClicks,
  setupTodoClicks,
} from "./display.js";

loadProjects();
createInbox();
displayProjects();
displayTodos();
setupProjectClicks();
setupTodoClicks();
console.log("index.js loaded");
