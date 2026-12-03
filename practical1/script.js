const simulateBtn = document.getElementById("simulateBtn");
const logBody = document.getElementById("networkLogBody");
const reqBox = document.getElementById("reqHeadersBox");
const resBox = document.getElementById("resHeadersBox");
const timestampLabel = document.getElementById("liveTimestamp");

const sampleRoutes = [
  { path: "/api/iwt/26CSE0106/syllabus.json", type: "fetch", size: "1.9 KB", mime: "application/json" },
  { path: "/practical1/index.html", type: "document", size: "3.8 KB", mime: "text/html; charset=utf-8" },
  { path: "/assets/cse-core-schedule.json", type: "xhr", size: "2.4 KB", mime: "application/json" },
  { path: "/practical1/style.css", type: "stylesheet", size: "2.1 KB", mime: "text/css; charset=utf-8" }
];

let routeIndex = 0;

function updateTimestamp() {
  const now = new Date();
  timestampLabel.textContent = "Last capture: " + now.toLocaleTimeString();
}

function addSimulatedEntry() {
  const entry = sampleRoutes[routeIndex % sampleRoutes.length];
  routeIndex++;
  const latency = Math.floor(Math.random() * 14) + 5;
  const nowStr = new Date().toISOString();

  const prevSelected = logBody.querySelectorAll(".selected-row");
  prevSelected.forEach((row) => row.classList.remove("selected-row"));

  const row = document.createElement("tr");
  row.className = "selected-row";
  row.innerHTML = `
    <td>${entry.path}</td>
    <td><span class="badge get">GET</span></td>
    <td><span class="badge ok">200 OK</span></td>
    <td>${entry.type}</td>
    <td>${entry.size}</td>
    <td>${latency} ms</td>
  `;

  logBody.prepend(row);
  if (logBody.rows.length > 7) {
    logBody.deleteRow(logBody.rows.length - 1);
  }

  reqBox.textContent =
`Request URL: http://localhost:5500${entry.path}
Request Method: GET
Status Code: 200 OK
Host: localhost:5500
Accept: */*
Connection: keep-alive
X-Client-Dept: CSE CORE`;

  resBox.textContent =
`HTTP/1.0 200 OK
Date: ${nowStr}
Server: SimpleHTTP/0.6 Python/3.15.0
Content-Type: ${entry.mime}
Cache-Control: no-cache
X-Course-Code: 26CSE0106`;

  updateTimestamp();
}

simulateBtn.addEventListener("click", addSimulatedEntry);
updateTimestamp();
