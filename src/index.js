import "./styles.css";
import { loadProjects } from "./storage.js";
import { createInbox } from "./projects.js";
loadProjects();
createInbox();
console.log("index.js loaded");
