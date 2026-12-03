const statusBanner = document.getElementById("statusBanner");
const dismissBanner = document.getElementById("dismissBanner");
const mentorQueryForm = document.getElementById("mentorQueryForm");
const queryAlert = document.getElementById("queryAlert");

dismissBanner.addEventListener("click", () => {
  statusBanner.style.display = "none";
});

mentorQueryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = document.getElementById("queryTopic").value;
  const priority = document.getElementById("queryPriority").value;
  const ticketId = "IWT-" + Math.floor(1000 + Math.random() * 9000);

  queryAlert.hidden = false;
  queryAlert.innerHTML =
    `<strong>Query Submitted (${ticketId}):</strong> Topic <em>${topic}</em> logged with <strong>${priority}</strong> priority.`;

  mentorQueryForm.reset();
});
