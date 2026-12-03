const hubRegForm = document.getElementById("hubRegForm");
const hubAlert = document.getElementById("hubAlert");

hubRegForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!hubRegForm.checkValidity()) {
    hubRegForm.reportValidity();
    return;
  }

  const name = document.getElementById("memberName").value.trim();
  const roll = document.getElementById("memberRoll").value.trim();
  const club = document.getElementById("clubSelect").value;

  hubAlert.classList.remove("d-none");
  hubAlert.innerHTML =
    `<strong>Registration Confirmed!</strong> ${name} (<code>${roll}</code>) enrolled in <strong>${club}</strong>.`;
});
