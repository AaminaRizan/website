document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.filters input[type="checkbox"]');

  checkboxes.forEach((box) => {
    box.addEventListener('change', () => {
      const selected = [];
      checkboxes.forEach((cb) => {
        if (cb.checked) {
          selected.push(cb.parentElement.textContent.trim());
        }
      });
      console.log("Selected Filters:", selected);
    });
  });
});
