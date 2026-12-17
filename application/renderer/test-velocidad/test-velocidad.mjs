import SpeedTest from "../../node_modules/@cloudflare/speedtest/dist/speedtest.js";

const startButton = document.getElementById("start-test-btn");
const status = document.getElementById("test-status");
const downloadResult = document.getElementById("download-result");
const uploadResult = document.getElementById("upload-result");
const latencyResult = document.getElementById("latency-result");

let speedTest;
let measurementError = false;

function formatSpeed(bitsPerSecond) {
  return Number.isFinite(bitsPerSecond)
    ? (bitsPerSecond / 1_000_000).toFixed(1)
    : "—";
}

function formatLatency(milliseconds) {
  return Number.isFinite(milliseconds) ? milliseconds.toFixed(0) : "—";
}

function renderResults(results) {
  const summary = results.getSummary();
  downloadResult.textContent = formatSpeed(summary.download);
  uploadResult.textContent = formatSpeed(summary.upload);
  latencyResult.textContent = formatLatency(summary.latency);
}

function beginTest() {
  if (!speedTest || speedTest.isFinished) {
    measurementError = false;
    downloadResult.textContent = "—";
    uploadResult.textContent = "—";
    latencyResult.textContent = "—";
    status.textContent = "Midiendo tu conexión…";

    speedTest = new SpeedTest({ autoStart: false });
    speedTest.onRunningChange = (isRunning) => {
      startButton.textContent = isRunning ? "Pausar test" : "Reanudar test";
    };
    speedTest.onResultsChange = () => renderResults(speedTest.results);
    speedTest.onError = (message, httpStatus) => {
      measurementError = true;
      console.error(
        "Error durante el test de velocidad:",
        message,
        httpStatus,
      );
      status.textContent = "No se pudo completar una medición. La prueba continuará.";
    };
    speedTest.onFinish = (results) => {
      renderResults(results);
      status.textContent = measurementError
        ? "Test finalizado con algunas mediciones no disponibles."
        : "Test finalizado.";
      startButton.textContent = "Repetir test";
    };
  }

  speedTest.play();
}

document.getElementById("back-btn").addEventListener("click", () => {
  window.location.href = "../settings.html";
});

document.getElementById("min-btn").addEventListener("click", () => {
  window.api.minimizeWindow();
});
document.getElementById("close-btn").addEventListener("click", () => {
  window.api.closeWindow();
});

const maxButton = document.getElementById("max-btn");
maxButton.addEventListener("click", () => window.api.maximizeWindow());
window.api.isMaximized().then((isMaximized) => {
  if (isMaximized) maxButton.textContent = "❐";
});
window.api.onWindowMaximized(() => (maxButton.textContent = "❐"));
window.api.onWindowRestored(() => (maxButton.textContent = "◻"));

window.api.getAppVersion().then((version) => {
  document.getElementById("app-version").textContent = `v${version}`;
});

startButton.addEventListener("click", beginTest);
