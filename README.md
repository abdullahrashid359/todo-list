# Tackl — Todo List App

A feature-rich todo list application built as part of **The Odin Project** Full Stack JavaScript curriculum. This project focuses on applying **OOP principles**, **ES6 modules**, **Webpack**, and **localStorage persistence** to build a real-world productivity app.

## Live Demo

**Live:** (https://abdullahrashid359.github.io/todo-list/)

## Screenshots

![Tackl Main View](./screenshots/main.png)

## Features

* Create, edit, and delete projects to organize your tasks
* Create, edit, and delete todos within each project
* Set due dates and priority levels (Low, Medium, High) for todos
* Mark todos as complete with a checkbox
* Persistent storage - all data saved to localStorage and restored on page reload
* Default project always available and protected from deletion
* Dynamic DOM rendering - no page reloads
* Dialog-based forms for creating and editing projects and todos
* Modular code structure with ES6 modules and clear separation of concerns

## Built With

* HTML5
* CSS3
* JavaScript (ES6 Classes)
* Webpack
* Google Fonts (Inter)
* localStorage API

## What I Learned

Through this project, I gained hands-on experience with:

* Applying OOP principles - single responsibility, loose coupling, and separation of concerns
* Architecting a multi-module JavaScript application from scratch
* Using ES6 classes for data modeling (Todo, Project, ProjectManager)
* Separating data logic, DOM rendering, event handling, and storage into distinct modules
* Serializing and deserializing class instances to/from JSON for localStorage persistence
* Using single HTML dialog-based forms for different purposes such as creating and editing
* Event delegation for dynamically rendered DOM elements
* Managing application state without a framework

## Project Structure

```text
src/
├── index.js         — Webpack entry point, initializes app
├── app.js           — Initializes all modules and loads storage
├── todo.js          — Todo class
├── project.js       — Project class
├── projectManager.js — ProjectManager class
├── domManager.js    — DOM rendering functions
├── projectEvents.js — Project CRUD event handlers
├── todoEvents.js    — Todo CRUD event handlers
├── storage.js       — localStorage save/load
├── style.css
└── template.html
```

## Running Locally

1. Clone the repository

```bash
git clone https://github.com/abdullahrashid359/todo-list.git
```

2. Navigate to the project directory

```bash
cd todo-list
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npx webpack serve
```

5. Build the production bundle

```bash
npx webpack
```

## Acknowledgements

This project was completed as part of **The Odin Project** JavaScript course in Full Stack JavaScript Path.

https://www.theodinproject.com/lessons/node-path-javascript-todo-list