export function initMegaMenu() {
  const menu = document.getElementById("mega-menu");
  const button = document.getElementById("categories-btn");

  if (!menu || !button) return;

  let isOpen = false;

  const setOpen = (open: boolean) => {
    isOpen = open;
    menu.style.display = open ? "flex" : "none";
  };

  setOpen(false);

  button.addEventListener("click", () => setOpen(!isOpen));

  document.addEventListener("click", (event) => {
    const target = event.target as Node;
    if (!menu.contains(target) && !button.contains(target)) {
      setOpen(false);
    }
  });
}

initMegaMenu();
