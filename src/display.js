import { getProjects, findProject, getTodos } from "./projects.js";
import { formatDistanceToNow, parseISO } from "date-fns";
import { saveProjects } from "./storage.js";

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
    displayTodos();
  });
}

export function createTodoListing(todo) {
  const todoRow = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  todoRow.appendChild(checkbox);
  if (todo.completed) {
    todoRow.classList.add("completed");
  }
  const titleHolder = document.createElement("span");
  titleHolder.textContent = todo.title;
  titleHolder.classList.add("todo-title");
  todoRow.appendChild(titleHolder);
  const priorityHolder = document.createElement("span");
  priorityHolder.textContent = `Priority: ${todo.priority}`;
  todoRow.appendChild(priorityHolder);
  //template literal for second class
  priorityHolder.classList.add("tag", `priority-${todo.priority}`);
  //if protecting against a todo that doesnt have a date
  if (todo.dueDate) {
    const dueDateHolder = document.createElement("span");
    //using date-fns functions to change todo.dueDate into a countdown of days
    dueDateHolder.textContent = formatDistanceToNow(parseISO(todo.dueDate), {
      addSuffix: true,
    });
    dueDateHolder.classList.add("tag", "due-date");
    todoRow.appendChild(dueDateHolder);
  }
  todoRow.dataset.id = todo.id;
  const todoDetails = document.createElement("div");
  const descriptionWrapper = document.createElement("p");
  descriptionWrapper.textContent = todo.description;
  descriptionWrapper.classList.add("todo-description");
  const editButton = document.createElement("button");
  editButton.textContent = "Edit Todo";
  editButton.classList.add("edit-button", "primary-button", "small-button");
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete Todo";
  deleteButton.classList.add(
    "delete-button",
    "primary-button",
    "danger-button",
    "small-button",
  );
  todoDetails.appendChild(descriptionWrapper);
  todoDetails.classList.add("todo-details");
  todoDetails.appendChild(editButton);
  todoDetails.appendChild(deleteButton);
  todoRow.appendChild(todoDetails);

  return todoRow;
}

export function displayTodos() {
  const todosView = document.getElementById("todos-view");
  todosView.innerHTML = "";
  const selectedProject = findProject(selectedProjectId);
  const projectHeading = document.createElement("h2");
  projectHeading.textContent = selectedProject.title;
  todosView.appendChild(projectHeading);
  const selectedProjectTodos = getTodos(selectedProjectId);
  if (selectedProjectTodos.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No todos in this project yet";
    emptyMessage.classList.add("empty-message");
    todosView.appendChild(emptyMessage);
    return;
  }
  const todoList = document.createElement("ul");
  todoList.id = "todo-list";
  selectedProjectTodos.forEach(function (todo) {
    const newTodo = createTodoListing(todo);
    todoList.appendChild(newTodo);
  });
  todosView.appendChild(todoList);
}

export function setupTodoClicks() {
  const main = document.getElementById("main");
  main.addEventListener("change", function (e) {
    if (e.target.type !== "checkbox") return;
    const checkedTodo = e.target.closest("li");
    const checkedTodoId = checkedTodo.dataset.id;
    const foundTodo = getTodos(selectedProjectId).find(
      //takes todo compares id to checkedTodoId and returns result
      (todo) => todo.id === checkedTodoId,
    );
    if (!foundTodo) return;
    foundTodo.toggleComplete();
    saveProjects();
    displayTodos();
  });

  main.addEventListener("click", function (e) {
    if (e.target.type === "checkbox") return;
    const selectedRow = e.target.closest("li");
    if (!selectedRow) return;
    if (e.target.closest(".todo-details")) return;
    //toggling expanded class on and off for descriptions
    selectedRow.classList.toggle("expanded");
  });
}

export function getSelectedProjectId() {
  return selectedProjectId;
}
