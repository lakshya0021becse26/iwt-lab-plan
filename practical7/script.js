const form = document.getElementById("validatedForm");
const feedback = document.getElementById("validationFeedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = document.getElementById("fullName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();
  const sem = document.getElementById("semester").value.trim();

  feedback.className = "feedback success";
  feedback.textContent = `All HTML5 validation constraints passed for ${name} (Roll No.: ${roll}, Semester ${sem}).`;
});

form.addEventListener("reset", () => {
  feedback.className = "feedback";
  feedback.textContent = "";
});
