

function scrapeTutorial() {
  const el = document.querySelector(".ttypography");
  if (el && !el.innerText.includes("Tutorial is loading")) {
    // Expand spoilers if needed
    document.querySelectorAll(".spoiler-content").forEach(spoiler => {
      spoiler.style.display = "block"; // reveal hidden spoilers
    });

    return el.innerHTML;
  }
  return null;
}

function waitForTutorial() {
  return new Promise((resolve) => {
    const check = setInterval(() => {
      const data = scrapeTutorial();
      if (data) {
        clearInterval(check);
        resolve(data);
      }
    }, 500); // check every 0.5s
  });
}

waitForTutorial().then(tutText => {
  chrome.runtime.sendMessage({ action: "tutorialData", tut_content: tutText });
});




