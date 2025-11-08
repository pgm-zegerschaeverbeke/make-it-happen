export const $closeListIcon = document.querySelector(".close__list");

document.addEventListener("DOMContentLoaded", function () {
  const $hamburger = document.querySelector(".hamburger");
  const $sidebarList = document.querySelector(".sidebar__list");
  const $newListBtn = document.querySelector(".btn--new-list");
  const $smallLogoutBtn = document.querySelector(".btn--logout-small");

  function toggleSidebar() {
    $sidebarList.classList.toggle("display-flex");
    $newListBtn.classList.toggle("display-flex");
    $hamburger.classList.toggle("hidden");
    $closeListIcon.classList.toggle("display-flex");
    $smallLogoutBtn.classList.toggle("display-flex");
  }

  function handleResize() {
    if (window.innerWidth >= 1024) {
      $closeListIcon.classList.remove("display-flex");
      $smallLogoutBtn.classList.remove("display-flex");
    } else {
      if ($sidebarList.classList.contains("display-flex")) {
        $closeListIcon.classList.add("display-flex");
      }
    }
  }

  // Event listeners
  $hamburger.addEventListener("click", toggleSidebar);
  $closeListIcon.addEventListener("click", toggleSidebar);
  window.addEventListener("resize", handleResize);
});