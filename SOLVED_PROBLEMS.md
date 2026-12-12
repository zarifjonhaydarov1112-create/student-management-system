# Solved Problems

This document records example bugs, their impact, and the implemented fixes.

## 1. Form accepted invalid student information

**Problem:** A user could submit a blank/whitespace-only name or a grade outside the valid 0–100 range.

**Impact:** Incorrect records could appear in the student list and affect the average grade.

**Solution implemented:**
- Trim whitespace from the student's name.
- Require at least two characters.
- Validate the email address.
- Require a course selection.
- Accept only numeric grades from 0 through 100.
- Display Bootstrap validation feedback.

**Files changed:** `index.html`, `js/app.js`

**How to test:**
1. Click **Add student**.
2. Submit the empty form: it should not save.
3. Enter a name containing only spaces: it should not save.
4. Enter a grade of `101` or `-1`: it should not save.
5. Enter valid information: the student should be added.

## 2. Search and course filter must work together

**Problem:** A common filtering bug is applying search and course filtering separately, so one filter overwrites the other.

**Solution implemented:** `renderStudents()` checks both conditions for each record and displays only records matching both.

**How to test:** Search for a student while a course filter is selected. Only matching students in that course should appear.

## 3. Edit and delete must target the selected student

**Problem:** Using a row number as an identifier can modify or delete the wrong student after filtering or sorting.

**Solution implemented:** Every student has a stable `id`. Edit and delete actions look up records by that ID.

**How to test:** Filter the table, edit one visible student, and verify that no other record changes. Then delete a selected student and confirm only that record is removed.

## 4. Data should survive a page refresh

**Problem:** Keeping records only in a JavaScript array loses changes when the page reloads.

**Solution implemented:** `saveStudents()` writes the array to `localStorage`, and `loadStudents()` restores it when the app starts.

**How to test:** Add a student and refresh the page in the same browser. The record should still be present.

## Summary

The current project contains the fixes described above. These are documented solved issues, not intentionally broken features. The app is a front-end learning demo and does not use a secure server or shared database.
