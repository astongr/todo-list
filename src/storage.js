import { myProjects, Project } from "./projects.js";
import { Todo } from "./todo.js";
const STORAGE_KEY = "todo-projects";

export function saveProjects() {
  const myProjectsString = JSON.stringify(myProjects);
  localStorage.setItem(STORAGE_KEY, myProjectsString);
}

export function rebuildTodo(saved) {
  const rebuilt = new Todo(
    saved.title,
    saved.description,
    saved.dueDate,
    saved.priority,
  );
  rebuilt.id = saved.id;
  rebuilt.completed = saved.completed;
  return rebuilt;
}

export function rebuildProject(saved) {
  const rebuiltProject = new Project(saved.title);
  rebuiltProject.id = saved.id;
  saved.todos.forEach(function (todo) {
    const rebuilt = rebuildTodo(todo);
    rebuiltProject.addTodo(rebuilt);
  });
  return rebuiltProject;
}

export function loadProjects() {
  const savedString = localStorage.getItem(STORAGE_KEY);
  if (savedString === null) return;
  const myProjectsData = JSON.parse(savedString);
  myProjectsData.forEach(function (savedProject) {
    const rebuiltProject = rebuildProject(savedProject);
    myProjects.push(rebuiltProject);
  });
}
