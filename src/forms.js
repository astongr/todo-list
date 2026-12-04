import { createProject } from "./projects.js";
import { saveProjects } from "./storage.js";
import { displayProjects } from "./display.js";

export function setupProjectForm() {
  const createProjectButton = document.getElementById("create-project-button");
  const projectDialog = document.getElementById("project-dialog");
  const cancelProjectButton = document.getElementById("project-cancel-button");
  const projectForm = document.getElementById("project-form");
  const titleInput = document.getElementById("project-title");

  projectForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = titleInput.value.trim();
    if (!title) return;
    createProject(title);
    saveProjects();
    displayProjects();
    projectForm.reset();
    projectDialog.close();
  });

  createProjectButton.addEventListener("click", function () {
    projectDialog.showModal();
  });

  cancelProjectButton.addEventListener("click", function () {
    projectForm.reset();
    projectDialog.close();
  });
}
