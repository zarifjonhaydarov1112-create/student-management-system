const STORAGE_KEY = "student-management-records";

const elements = {
  tableBody: document.getElementById("studentTableBody"),
  emptyState: document.getElementById("emptyState"),
  search: document.getElementById("searchInput"),
  courseFilter: document.getElementById("courseFilter"),
  form: document.getElementById("studentForm"),
  modal: document.getElementById("studentModal"),
  modalTitle: document.getElementById("studentModalLabel"),
  id: document.getElementById("studentId"),
  name: document.getElementById("studentName"),
  email: document.getElementById("studentEmail"),
  course: document.getElementById("studentCourse"),
  grade: document.getElementById("studentGrade"),
  formError: document.getElementById("formError"),
  total: document.getElementById("totalStudents"),
  average: document.getElementById("averageGrade"),
  passing: document.getElementById("passingStudents")
};

const modal = new bootstrap.Modal(elements.modal);

const starterStudents = [
  { id: "s-101", name: "Alex Johnson", email: "alex@example.com", course: "Web Development", grade: 88 },
  { id: "s-102", name: "Maya Smith", email: "maya@example.com", course: "Electrical Engineering", grade: 76 },
  { id: "s-103", name: "Daniel Lee", email: "daniel@example.com", course: "Computer Science", grade: 94 }
];

let students = loadStudents();

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...starterStudents];
  } catch (error) {
    console.error("Could not read saved student data:", error);
    return [...starterStudents];
  }
}

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    console.error("Could not save student data:", error);
    showFormError("Your browser could not save the data. Check browser storage settings.");
  }
}

function renderStudents() {
  const searchTerm = elements.search.value.trim().toLowerCase();
  const selectedCourse = elements.courseFilter.value;

  const filteredStudents = students.filter((student) => {
    const matchesSearch = [student.name, student.email, student.course]
      .some((value) => value.toLowerCase().includes(searchTerm));
    const matchesCourse = !selectedCourse || student.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  elements.tableBody.replaceChildren();
  filteredStudents.forEach((student) => {
    elements.tableBody.append(createStudentRow(student));
  });

  elements.emptyState.hidden = filteredStudents.length !== 0;
  updateStatistics();
}

function updateStatistics() {
  const total = students.length;
  const average = total
    ? students.reduce((sum, student) => sum + Number(student.grade), 0) / total
    : null;
  const passing = students.filter((student) => Number(student.grade) >= 50).length;

  elements.total.textContent = total;
  elements.average.textContent = average === null ? "—" : `${average.toFixed(1)}%`;
  elements.passing.textContent = passing;
}

function showFormError(message) {
  elements.formError.textContent = message;
  elements.formError.hidden = false;
}

function clearFormError() {
  elements.formError.textContent = "";
  elements.formError.hidden = true;
}

function resetForm() {
  elements.form.reset();
  elements.id.value = "";
  elements.form.classList.remove("was-validated");
  clearFormError();
  elements.modalTitle.textContent = "Add student";
}

function isFormValid() {
  const nameValid = elements.name.value.trim().length >= 2;
  const emailValid = elements.email.validity.valid && elements.email.value.trim() !== "";
  const courseValid = elements.course.value !== "";
  const gradeValue = elements.grade.value;
  const gradeValid = gradeValue !== "" && Number(gradeValue) >= 0 &&
    Number(gradeValue) <= 100;

  elements.name.setCustomValidity(nameValid ? "" : "Enter at least 2 characters.");
  elements.email.setCustomValidity(emailValid ? "" : "Enter a valid email.");
  elements.course.setCustomValidity(courseValid ? "" : "Choose a course.");
  elements.grade.setCustomValidity(gradeValid ? "" : "Grade must be between 0 and 100.");

  elements.form.classList.add("was-validated");
  return elements.form.checkValidity();
}

function handleFormSubmit(event) {
  event.preventDefault();
  clearFormError();

  if (!isFormValid()) return;

  const studentData = {
    name: elements.name.value.trim(),
    email: elements.email.value.trim(),
    course: elements.course.value,
    grade: Number(elements.grade.value)
  };

  const existingId = elements.id.value;
  if (existingId) {
    const studentIndex = students.findIndex((student) => student.id === existingId);
    if (studentIndex === -1) {
      showFormError("This student could not be found. Refresh and try again.");
      return;
    }
    students[studentIndex] = { ...students[studentIndex], ...studentData };
  } else {
    students.push({
      id: window.crypto?.randomUUID ? crypto.randomUUID() : `student-${Date.now()}`,
      ...studentData
    });
  }

  saveStudents();
  renderStudents();
  modal.hide();
  resetForm();
}

function handleTableClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const student = students.find((item) => item.id === button.dataset.id);
  if (!student) return;

  if (button.dataset.action === "edit") {
    elements.id.value = student.id;
    elements.name.value = student.name;
    elements.email.value = student.email;
    elements.course.value = student.course;
    elements.grade.value = student.grade;
    elements.modalTitle.textContent = "Edit student";
    clearFormError();
    modal.show();
  }

  if (button.dataset.action === "delete") {
    const confirmed = window.confirm(`Delete ${student.name}?`);
    if (!confirmed) return;
    students = students.filter((item) => item.id !== student.id);
    saveStudents();
    renderStudents();
  }
}

document.getElementById("addStudentButton").addEventListener("click", resetForm);
elements.form.addEventListener("submit", handleFormSubmit);
elements.tableBody.addEventListener("click", handleTableClick);
elements.search.addEventListener("input", renderStudents);
elements.courseFilter.addEventListener("change", renderStudents);
elements.modal.addEventListener("hidden.bs.modal", resetForm);

renderStudents();
