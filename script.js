// ===== Section buttons =====
// All sections start hidden. Click a button to open its section;
// click the same button again to return to the blank landing page.
const tabs = document.querySelectorAll(".tab");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    const wasOpen = tab.classList.contains("active");
    tabs.forEach(function (other) {
      const section = document.getElementById(other.dataset.target);
      const show = other === tab && !wasOpen;
      other.classList.toggle("active", show);
      other.setAttribute("aria-expanded", String(show));
      section.classList.toggle("hidden", !show);
    });
  });
});

// ===== Total credits =====
// Add up the "No. of Credits" column and show the total under the table
const rows = document.querySelectorAll("#courses tbody tr");
let total = 0;
rows.forEach(function (row) {
  total += Number(row.cells[2].textContent);
});
document.getElementById("total-credits").textContent = total;

// ===== Light / dark mode toggle =====
const themeButton = document.getElementById("theme-toggle");
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Switch to light mode";
  } else {
    themeButton.textContent = "Switch to dark mode";
  }
});
