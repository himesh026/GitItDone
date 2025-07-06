<p align="center">
  <img src="icon.png" alt="GitItDone Logo" width="300" />
</p>


# 🔥 GitItDone — Push LeetCode Code to GitHub Instantly

**GitItDone** is a lightweight Chrome extension that lets you **instantly push your LeetCode problem solutions to GitHub** in one click, with automatic language detection and filename formatting.

---

## ❓ What is GitItDone?

GitItDone is a **developer productivity extension** for LeetCode users who want to maintain a clean, structured GitHub repository of their coding solutions.

Instead of manually copying your code, switching tabs, creating files, committing, and pushing — just **click a button** and it’s all done.

---

## ⚙️ How Does It Work?

GitItDone injects a script into LeetCode’s problem page, detects the open code from the Monaco editor, reads the current problem name, language, and URL, and then:

- Converts your solution into a code file with the correct extension (`.cpp`, `.py`, etc.)
- Pushes the file directly to your GitHub repository using the GitHub API
- Displays a fun popup: **🔥 Eat. Code. Push. Repeat.**

---

## 🧠 Why I Built It

As someone practicing Data Structures and Algorithms daily, I wanted:

- A **one-click GitHub sync** for LeetCode
- Full control over when and how to push
- Language detection + custom file naming
- Fun, motivational visuals while coding

There were tools like LeetHub, but they were bloated or unreliable with LeetCode’s frequent UI changes.  
**GitItDone** is my minimal, fun, and reliable alternative.

---

## 🚀 Features

- ✅ Auto-detect language via Monaco editor
- ✅ Extract problem title and clean file naming
- ✅ Pushes directly to your GitHub repo
- ✅ Flame-themed dark UI and alert popups
- ✅ Only pushes when **you click** — no auto-triggers
- ✅ Works offline (if token has push rights)

---

## 🧑‍💻 How to Set Up GitItDone for Local Development

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/GitItDone.git
cd GitItDone
```

### 2. Set your GitHub token
Open injected.js and set your GitHub personal access token and target repo:
```bash
const token = "ghp_XXXXXXXXXXXXXXXXXXXXXXXXXXXXX";
const repo = "yourusername/your-dsa-repo-name";
```
Token should have repo scope
We recommend using a fine-grained token with commit access only

### 3. Load the extension in Chrome
- Visit chrome://extensions
- Enable Developer mode
- Click Load unpacked
- Select your GitItDone folder
- You're ready to push! 🎯

---

### Usage
- Go to any LeetCode problem
- Write or paste your solution in the code editor
- Open the GitItDone popup
- Click 🔥 Push to GitHub
- Done. You’ll see a popup: "Eat. Code. Push. Repeat."

---

### Logo
Logo designed using GitHub's cat outline + fire-enhanced </> symbol.
Represents a coder pushing hot solutions to their GitHub vault. 🔥🐱‍💻
