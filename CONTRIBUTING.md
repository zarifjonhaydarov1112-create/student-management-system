# Contributing

Thank you for considering a contribution to Student Management System!

## How to contribute

1. Fork the repository (if you do not have write access).
2. Clone your fork to your computer.
3. Create a branch for your change.
4. Make a focused change.
5. Test the application in a browser.
6. Commit and push your branch.
7. Open a Pull Request describing the change.

## Branch naming

Use a short descriptive name:

- `feature/add-student-export`
- `fix/student-form-validation`
- `docs/update-readme`

## Commit messages

Use clear, action-oriented messages:

- `Fix grade validation`
- `Add course filter`
- `Improve mobile table layout`

## Code guidelines

- Use meaningful variable and function names.
- Keep reusable student-row markup in `js/components.js`.
- Keep application behavior in `js/app.js`.
- Keep styling in `css/style.css`.
- Validate user input before saving.
- Use `textContent` rather than inserting user-provided strings with `innerHTML`.
- Keep the interface responsive and accessible with labels and button names.

## Before opening a Pull Request

- [ ] The page opens without console errors.
- [ ] Add student works with valid information.
- [ ] Invalid or missing information is rejected.
- [ ] Search and course filtering work together.
- [ ] Edit updates the selected student only.
- [ ] Delete removes the selected student only.
- [ ] Data remains after refreshing the browser.
- [ ] Layout works on desktop and mobile.
- [ ] README is updated if behavior or setup changes.

## Pull Request description

Explain:
- What problem you solved.
- What you changed.
- How you tested it.
- Screenshots, if the UI changed.
