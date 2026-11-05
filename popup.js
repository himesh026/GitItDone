const $ = (id) => document.getElementById(id);
const setStatus = (msg) => ($("status").textContent = msg);

const LANG_EXT = {
  python: ".py", python3: ".py", cpp: ".cpp", c: ".c", java: ".java",
  javascript: ".js", csharp: ".cs", go: ".go", ruby: ".rb", rust: ".rs",
  kotlin: ".kt", swift: ".swift", php: ".php", typescript: ".ts",
  scala: ".scala", mysql: ".sql", plaintext: ".txt",
};

// Runs inside the LeetCode page (MAIN world) so it can see window.monaco.
function readFromPage() {
  const models = window.monaco?.editor?.getModels?.() || [];
  if (!models.length) return { error: "Monaco editor not found. Refresh the page and try again." };
  const model = models.find((m) => (m.getLanguageId?.() || m.getModeId?.()) !== "plaintext") || models[0];
  return {
    code: model.getValue(),
    langId: model.getLanguageId?.() || model.getModeId?.() || "plaintext",
    title: document.title.split(" - ")[0].trim(),
    url: location.href,
  };
}

async function pushToGitHub({ code, langId, title, url }, token, repo) {
  const ext = LANG_EXT[langId.toLowerCase()] || `.${langId}`;
  const path = title.replace(/[^a-z0-9]/gi, "_") + ext;
  const content = `// Problem: ${title}\n// URL: ${url}\n\n${code}`;
  const encoded = btoa(unescape(encodeURIComponent(content)));
  const api = `https://api.github.com/repos/${repo}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
  };

  const check = await fetch(api, { headers });
  const sha = check.ok ? (await check.json()).sha : undefined;

  const res = await fetch(api, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message: `Add ${title}`, content: encoded, sha }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`${res.status} ${err.message || res.statusText}`);
  }
  return path;
}

chrome.storage.local.get(["repo", "token"], ({ repo, token }) => {
  if (repo) $("repo").value = repo;
  if (token) $("token").value = token;
});

$("push").addEventListener("click", async () => {
  const repo = $("repo").value.trim();
  const token = $("token").value.trim();
  if (!repo || !token) return setStatus("⚠️ Enter repo and token first.");
  chrome.storage.local.set({ repo, token });

  $("push").disabled = true;
  setStatus("Pushing...");
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url?.startsWith("https://leetcode.com/problems/")) {
      throw new Error("Open a leetcode.com/problems/... page first.");
    }
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: readFromPage,
    });
    if (result.error) throw new Error(result.error);
    const path = await pushToGitHub(result, token, repo);
    setStatus(`🔥 Eat. Code. Push. Repeat! ✅ (${path})`);
  } catch (e) {
    setStatus("❌ " + e.message);
  } finally {
    $("push").disabled = false;
  }
});
