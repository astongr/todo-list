import {
  createProject,
  addTodoToProject,
  deleteTodoFromProject,
  getTodos,
} from "./projects.js";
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
  const mainSection = document.getElementById("main");
  const todoSubmitButton = document.getElementById("todo-submit-button");
  let editingTodoId = null;

  createTodoButton.addEventListener("click", function () {
    editingTodoId = null;
    todoForm.reset();
    todoSubmitButton.textContent = "Add Todo";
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

    if (editingTodoId) {
      const todoBeingEdited = getTodos(getSelectedProjectId()).find(
        (todo) => todo.id === editingTodoId,
      );
      if (!todoBeingEdited) return;
      todoBeingEdited.editDetails(title, description, dueDate);
      todoBeingEdited.changePriority(priority);
    } else {
      const newTodo = new Todo(title, description, dueDate, priority);
      addTodoToProject(getSelectedProjectId(), newTodo);
    }
    saveProjects();
    displayTodos();
    todoForm.reset();
    todoDialog.close();
  });
  mainSection.addEventListener("click", function (e) {
    const editButtonClicked = e.target.closest(".edit-button");
    if (!editButtonClicked) return;
    const editedTodosRow = editButtonClicked.closest("li");
    editingTodoId = editedTodosRow.dataset.id;
    const todoToEdit = getTodos(getSelectedProjectId()).find(
      //takes todo compares id to editingTodoId and returns result
      (todo) => todo.id === editingTodoId,
    );
    if (!todoToEdit) return;
    todoTitle.value = todoToEdit.title;
    todoDescription.value = todoToEdit.description;
    todoDate.value = todoToEdit.dueDate;
    todoPriority.value = todoToEdit.priority;
    todoSubmitButton.textContent = "Save Changes";
    todoDialog.showModal();
  });
}

export function setupDeleteTodo() {
  let pendingRemoveId = null;
  const mainArea = document.getElementById("main");
  const confirmDialog = document.getElementById("confirm-dialog");
  const cancelButton = document.getElementById("confirm-cancel-button");
  const confirmDeleteButton = document.getElementById("confirm-delete-button");
  mainArea.addEventListener("click", function (e) {
    const deleteButtonClicked = e.target.closest(".delete-button");
    if (!deleteButtonClicked) return;
    const deletedTodosRow = deleteButtonClicked.closest("li");
    pendingRemoveId = deletedTodosRow.dataset.id;
    confirmDialog.showModal();
  });
  cancelButton.addEventListener("click", function () {
    confirmDialog.close();
    pendingRemoveId = null;
  });
  confirmDeleteButton.addEventListener("click", function () {
    deleteTodoFromProject(getSelectedProjectId(), pendingRemoveId);
    saveProjects();
    displayTodos();
    confirmDialog.close();
    pendingRemoveId = null;
  });
}
