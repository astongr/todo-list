# Todo List

A todo list app with projects, built with vanilla JavaScript and bundled with webpack. Todos are grouped into projects, tagged by priority and due date, and saved in the browser so they are still there after a refresh. Built as part of The Odin Project's JavaScript course.

**[View it live](https://astongr.github.io/todo-list/)**

![The main view: a sidebar of projects and a todo with priority and due date tags](screenshots/overview.png)

## Features

- **Projects**: an Inbox is created on first load, and you can add your own. Clicking a project selects it and highlights it, and the main area shows that project's todos.
- **Create todos and projects**: each opens a dialog. A todo needs a title. The description and due date are optional, and the priority defaults to Medium. The todo goes into the project that is open.
- **Priority and due date tags**: priority is colour-coded (red, orange and green), and the due date is shown relative to today, for example "in 27 days" or "3 days ago", using date-fns. A todo with no due date shows no date tag.
- **Complete a todo**: ticking the checkbox strikes through the title and fades the row. Unticking undoes it.
- **Expand a todo**: clicking a row shows its description and Edit and Delete buttons.
- **Edit a todo**: the same dialog opens with the current values filled in, and "Save Changes" updates the todo.
- **Delete with confirmation**: a confirmation dialog stops a todo being deleted by accident.
- **Saved in the browser**: everything is stored in `localStorage`, and the todos are rebuilt as real `Todo` objects when the page loads.
- **A project with no todos** shows a short message instead of an empty page.

![Creating a project in a dialog](screenshots/create-project.png)

![An expanded todo showing its description and the Edit and Delete buttons](screenshots/expanded-todo.png)

![Editing a todo in the dialog, with its current values filled in](screenshots/edit-todo.png)

![The confirmation dialog shown before a todo is deleted](screenshots/delete-confirmation.png)

## What I practised

- **Planning before coding**: breaking the project into tickets, each with a short description and acceptance criteria, and building the data logic so it works in the console before any of the page existed.
- **Separating the logic from the page**: `todo.js` and `projects.js` hold the data and know nothing about the DOM, `storage.js` saves and loads, `display.js` puts things on the page, and `forms.js` collects input. Each file has one job.
- **Classes**: a `Todo` class with methods to toggle completion, change priority and edit details, and a `Project` class that holds its todos.
- **localStorage and JSON**: saving with `JSON.stringify`, and rebuilding real `Todo` and `Project` objects after `JSON.parse`, because parsed data loses its methods.
- **Event delegation**: one listener on a parent element that is never rebuilt, because the rows and lists inside it are redrawn on every change.
- **The data is the source of truth, the page is a view**: every change updates the data, saves it, then redraws.
- **Dialogs and forms**: `<dialog>` with `showModal()`, labels linked to their inputs, `required`, trimming input, and reusing one dialog for both creating and editing.
- **A third-party library**: installing date-fns and using `parseISO` and `formatDistanceToNow`.
- **CSS**: custom properties, Grid and Flexbox, a gradient background with a centred card, and shared button styles with a red variant for destructive actions, checked for text contrast.
- **Git and pull requests**: ten pull requests on feature branches, each squash-merged into `main`, and a deploy to GitHub Pages from the `dist` folder.

## Built with

- HTML
- CSS
- JavaScript (vanilla)
- webpack
- [date-fns](https://date-fns.org)

## Running it locally

```bash
npm install
npm run dev
```

To make a production build:

```bash
npm run build
```

## Known limitations

- An expanded todo closes when the list is redrawn, for example after ticking another todo.
- The selected project is not remembered after a refresh, so the first project is selected again.
- Dates in the past are accepted.
- The dialogs and rows have not been fully tested with a keyboard or a screen reader.

## Credits

- The tags and list design were inspired by [gda0's to-do list](https://gda0.github.io/to-do-list), and the sidebar and card layout by a glass-style todo app design I found online.
- Dates are formatted with [date-fns](https://date-fns.org).
