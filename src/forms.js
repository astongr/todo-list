import { createProject, addTodoToProject } from "./projects.js";
import { saveProjects } from "./storage.js";
import {
  displayProjects,
  getSelectedProjectId,
  displayTodos,
} from "./display.js";
import { Todo } from "./todo.js";

export function setupProjectForm() {
  const createProjectButton = document.getElementById("create-project-button");
  const projectDialog = document.getElementById("project-dialog");
  const cancelProjectButton = document.getElementById("project-cancel-button");
  const projectForm = document.getElementById("project-form");
  const titleInput = document.getElementById("project-title");

  projectForm.addEventListener("submit", function (e) {
    e.preventDefault();
    //.trim() used to trim spaces at beginning or end and combines with if to prevent title of just spaces.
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

export function setupTodoForm() {
  const createTodoButton = document.getElementById("create-todo-button");
  const todoDialog = document.getElementById("todo-dialog");
  const cancelTodoButton = document.getElementById("todo-cancel-button");
  const todoForm = document.getElementById("todo-form");
  const todoTitle = document.getElementById("todo-title");
  const todoDate = document.getElementById("todo-date");
  const todoDescription = document.getElementById("todo-description");
  const todoPriority = document.getElementById("todo-priority");

  createTodoButton.addEventListener("click", function () {
    todoDialog.showModal();
  });

  cancelTodoButton.addEventListener("click", function () {
    todoForm.reset();
    todoDialog.close();
  });

  todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = todoTitle.value.trim();
    if (!title) return;
    const dueDate = todoDate.value;
    const description = todoDescription.value.trim();
    const priority = todoPriority.value;
    const newTodo = new Todo(title, description, dueDate, priority);
    addTodoToProject(getSelectedProjectId(), newTodo);
    saveProjects();
    displayTodos();
    todoForm.reset();
    todoDialog.close();
  });
}
