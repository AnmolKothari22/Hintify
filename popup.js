// Load saved API key when popup opens
document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get("geminiApiKey", (data) => {
    if (data.geminiApiKey) {
      document.getElementById("apiKey").value = data.geminiApiKey;
    }
  });
});

// Save API key
document.getElementById("saveBtn").addEventListener("click", () => {
  const key = document.getElementById("apiKey").value.trim();
  if (!key) {
    alert("Please enter a valid API key!");
    return;
  }
  chrome.storage.local.set({ geminiApiKey: key }, () => {
    alert("API key saved!");
  });
});



