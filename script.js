const aircraftInfo = {
  a350: ["Airbus A350", "The A350 is a long-range, twin-engine wide-body airliner. Its design uses advanced materials and aerodynamic features to improve efficiency. This is a general overview; specifications vary by variant and airline configuration."],
  "787": ["Boeing 787 Dreamliner", "The 787 is a family of long-range, wide-body twin-engine jet airliners. It makes extensive use of composite materials and modern onboard systems."],
  "747": ["Boeing 747 Freighter", "The 747 freighter is designed for large-volume cargo operations. Its distinctive upper-deck shape and nose-loading capability make it recognizable."],
  f16: ["F-16 Fighting Falcon", "The F-16 is a single-engine multirole fighter aircraft. This page provides a high-level historical and engineering overview only."]
};
const search = document.getElementById("aircraftSearch");
const cards = [...document.querySelectorAll(".aircraft-card")];
const filters = [...document.querySelectorAll(".filter")];
let activeFilter = "All";
function updateAircraft() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesType = activeFilter === "All" || card.dataset.type === activeFilter;
    const matchesText = card.dataset.name.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
    card.hidden = !(matchesType && matchesText);
    if (!card.hidden) visible++;
  });
  document.getElementById("noResults").hidden = visible !== 0;
}
search.addEventListener("input", updateAircraft);
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  updateAircraft();
}));
const dialog = document.getElementById("aircraftDialog");
document.querySelectorAll("[data-details]").forEach(button => button.addEventListener("click", () => {
  const [title, description] = aircraftInfo[button.dataset.details];
  document.getElementById("dialogTitle").textContent = title;
  document.getElementById("dialogText").textContent = description;
  dialog.showModal();
}));
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
