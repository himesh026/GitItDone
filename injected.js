(async () => {
  try {
    const editor = window.monaco?.editor?.getModels?.()[0];
    if (!editor) {
      alert("⚠️ Monaco editor not available. Try refreshing.");
      return;
    }

    const code = editor.getValue();
    const title = document.title.split(" - ")[0].trim();
    const url = window.location.href;

    // Detect language using Monaco model
    const langId = editor.getLanguageId?.() || "txt"; 

    const langMap = {
      python: ".py",
      python3: ".py",
      cpp: ".cpp",
      c: ".c",
      java: ".java",
      javascript: ".js",
      csharp: ".cs",
      go: ".go",
      ruby: ".rb",
      rust: ".rs",
      kotlin: ".kt",
      swift: ".swift",
      php: ".php",
      typescript: ".ts",
      scala: ".scala",
      mysql: ".sql",
      plaintext: ".txt",
    };

    const ext = langMap[langId.toLowerCase()] || `.unknown.${langId}`;

    const fileName = title.replace(/[^a-z0-9]/gi, "_") + ext;
    const content = `// Problem: ${title}\n// URL: ${url}\n\n${code}`;
    const encoded = btoa(unescape(encodeURIComponent(content)));

    const token = "xxxxxxxxxxxxxxxxxxxx"; // Replace with real token
    const repo = "yourusername/yourrepo";
    const path = `${fileName}`;
    const api = `https://api.github.com/repos/${repo}/contents/${path}`;

    const check = await fetch(api, {
      method: "GET",
      headers: { Authorization: `token ${token}` },
    });
    const data = await check.json();
    const sha = data.sha || undefined;

    const res = await fetch(api, {
      method: "PUT",
      headers: {
        Authorization: `token ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Add ${title}`,
        content: encoded,
        sha: sha,
      }),
    });

    if (res.ok) {
      alert("🔥 Eat. Code. Push. Repeat! ✅");
    } else {
      alert("❌ Push failed: " + res.statusText);
    }
  } catch (e) {
    alert("❌ Error: " + e.message);
  }
})();
