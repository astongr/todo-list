import { getProjects } from "./projects.js";

let selectedProjectId = null;

export function createProjectListing(project) {
  const projectListing = document.createElement("li");
  projectListing.textContent = project.title;
  projectListing.dataset.id = project.id;
  if (project.id === selectedProjectId) {
    projectListing.classList.add("selected");
  }
  return projectListing;
}

export function displayProjects() {
  const projectList = document.getElementById("projects-list");
  projectList.innerHTML = "";
  const projects = getProjects();
  if (selectedProjectId === null) {
    selectedProjectId = projects[0].id;
  }
  projects.forEach(function (project) {
    const newProject = createProjectListing(project);
    projectList.appendChild(newProject);
  });
}

export function setupProjectClicks() {
  const projectList = document.getElementById("projects-list");
  projectList.addEventListener("click", function (e) {
    if (!e.target.dataset.id) return;
    selectedProjectId = e.target.dataset.id;
    displayProjects();
  });
}
