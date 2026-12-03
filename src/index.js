import "./styles.css";
import { loadProjects } from "./storage.js";
import { createInbox } from "./projects.js";
import { displayProjects, setupProjectClicks } from "./display.js";

loadProjects();
createInbox();
displayProjects();
setupProjectClicks();
console.log("index.js loaded");
