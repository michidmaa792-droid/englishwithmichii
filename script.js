
// Englishwithmichi - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Welcome message
  console.log("Welcome to Englishwithmichi!");

  // Current year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML = `
      <p>© ${new Date().getFullYear()} Englishwithmichi.
      All rights reserved.</p>
    `;
  }

});
