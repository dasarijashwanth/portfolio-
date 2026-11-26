// Theme toggle (dark by default, remembered in localStorage)
const toggle = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.setAttribute("data-theme", saved);

toggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Copy email button
const copyBtn = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("jashwanthdasari143@gmail.com");
    copyStatus.textContent = "Email copied. Paste it in your mail app.";
  } catch {
    copyStatus.textContent = "Copy failed. The email is jashwanthdasari143@gmail.com";
  }
  setTimeout(() => (copyStatus.textContent = ""), 4000);
});
