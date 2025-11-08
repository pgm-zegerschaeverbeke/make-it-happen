export function togglePopup(slug) {
  const popup = document.getElementById(`popup-${slug}`);

  // andere pop ups sluiten
  if (popup) {
    document.querySelectorAll(".adjust-popup").forEach((p) => {
      if (p !== popup) {
        p.classList.add("hidden");
      }
    });

    popup.classList.toggle("hidden");
    popup.classList.toggle("display-flex");
  } else {
    console.error(`Popup for category ${slug} not found.`);
  }
}


// Buiten popup klikken sluit de popup
document.addEventListener("click", (event) => {
  if (!event.target.closest(".category__adjust") && !event.target.closest(".adjust-popup")) {
    document.querySelectorAll(".adjust-popup").forEach((popup) => {
      popup.classList.add("hidden"); 
    });
  }
});










