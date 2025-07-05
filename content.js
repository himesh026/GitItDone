chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.action === "pushToGitHub") {
    injectScript();
  }
});

function injectScript() {
  const script = document.createElement("script");
  script.src = chrome.runtime.getURL("injected.js");
  document.documentElement.appendChild(script);
  script.onload = () => script.remove();
}
