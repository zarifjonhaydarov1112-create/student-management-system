// Reusable UI component for one student row.
function createStudentRow(student) {
  const row = document.createElement("tr");

  const identityCell = document.createElement("td");
  const identity = document.createElement("div");
  identity.className = "d-flex align-items-center";

  const avatar = document.createElement("span");
  avatar.className = "student-avatar";
  avatar.textContent = student.name.trim().charAt(0).toUpperCase();

  const name = document.createElement("span");
  name.className = "fw-semibold";
  name.textContent = student.name;

  identity.append(avatar, name);
  identityCell.append(identity);

  const emailCell = document.createElement("td");
  emailCell.textContent = student.email;

  const courseCell = document.createElement("td");
  courseCell.textContent = student.course;

  const gradeCell = document.createElement("td");
  const gradeBadge = document.createElement("span");
  gradeBadge.className = `badge ${student.grade >= 50 ? "text-bg-success" : "text-bg-danger"}`;
  gradeBadge.textContent = `${student.grade}%`;
  gradeCell.append(gradeBadge);

  const actionsCell = document.createElement("td");
  const actions = document.createElement("div");
  actions.className = "action-buttons";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "btn btn-sm btn-outline-primary";
  editButton.textContent = "Edit";
  editButton.dataset.action = "edit";
  editButton.dataset.id = student.id;
  editButton.setAttribute("aria-label", `Edit ${student.name}`);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-sm btn-outline-danger";
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";
  deleteButton.dataset.id = student.id;
  deleteButton.setAttribute("aria-label", `Delete ${student.name}`);

  actions.append(editButton, deleteButton);
  actionsCell.append(actions);

  row.append(identityCell, emailCell, courseCell, gradeCell, actionsCell);
  return row;
}
