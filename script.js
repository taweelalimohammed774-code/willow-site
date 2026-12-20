// Reveal sections smoothly when scrolling
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));

// Copy GitHub handle button
const copyBtn = document.getElementById("copyHandleBtn");
const copyStatus = document.getElementById("copyStatus");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("taweelalimohammed774-code");
      copyStatus.textContent = "GitHub handle copied!";
    } catch {
      copyStatus.textContent = "Handle: taweelalimohammed774-code";
    }
    setTimeout(() => {
      copyStatus.textContent = "";
    }, 2200);
  });
}