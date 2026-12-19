/* ==========================================================================
   Project Category Filtering
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const projectCards = Array.from(document.querySelectorAll(".project-card"));

    if (!filterButtons.length || !projectCards.length) return;

    function setFilter(category) {
      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.hidden = !matches;
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setFilter(btn.dataset.filter || "all");
      });
    });

    setFilter("all");
  });
})();
