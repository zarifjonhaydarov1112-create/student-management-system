# Student Management System

A responsive student dashboard built with HTML, CSS, Bootstrap 5, and vanilla JavaScript. It demonstrates CRUD operations (Create, Read, Update, Delete), search, filtering, form validation, reusable UI components, and browser storage.

## Features

- Add a student with name, email, course, and grade.
- Edit existing student records.
- Delete a student after confirmation.
- Search by name, email, or course.
- Filter students by course.
- View total students, average grade, and passing students.
- Responsive layout using Bootstrap.
- Save records in `localStorage`, so they remain after refreshing the same browser.

## Technologies

- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript (ES6)

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. For the best development experience, open the folder in VS Code and use the Live Server extension.

No build step or package installation is required. Bootstrap is loaded from a CDN, so an internet connection is needed for its styling and modal behavior.

## Project structure

```text
student-management-system/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── components.js
├── docs/
│   └── SOLVED_PROBLEMS.md
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── bug_report.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
├── .gitignore
└── README.md
```

## Solved problem example

The original form accepted invalid grades and sometimes accepted whitespace-only names. The solution trims the name, checks that it contains at least two characters, validates the email, requires a course, and restricts grades to 0–100. See [`docs/SOLVED_PROBLEMS.md`](docs/SOLVED_PROBLEMS.md).

## Git and GitHub workflow

To contribute changes on your own fork:

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/student-management-system.git
cd student-management-system

# Create a branch for one task
git checkout -b fix/student-form-validation

# Make and test your changes, then commit
git add .
git commit -m "Fix student form validation"

# Push your branch to your fork
git push -u origin fix/student-form-validation
```

Then open GitHub, create a Pull Request from your branch into the repository's `main` branch, review the changes, and merge it when approved.

### Fork workflow

1. Open the original repository on GitHub and click **Fork**.
2. Choose your GitHub account as the destination.
3. Clone your fork (not the original repository).
4. Create a feature or fix branch.
5. Commit and push your changes.
6. Open a Pull Request.

> A Fork is a GitHub copy of another repository. A branch is a separate line of work inside a repository. You do not need to fork your own repository; Fork is used when contributing to someone else's repository.

## Data note

This is a learning/demo project. Data is stored locally in the browser and is not shared between devices or users. Do not enter sensitive personal information.
