const copyButtons = document.querySelectorAll(".copy-btn");
const copyFeedback = document.getElementById("copyFeedback");

copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.getAttribute("data-target");
    const text = document.getElementById(targetId).textContent;

    try {
      await navigator.clipboard.writeText(text);
      copyFeedback.textContent = "Copied command block to clipboard!";
    } catch {
      copyFeedback.textContent = "Command selected (clipboard permission restricted in preview iframe).";
    }
  });
});
