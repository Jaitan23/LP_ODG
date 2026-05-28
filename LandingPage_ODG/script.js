const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealOnScroll.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealOnScroll.observe(item));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/*
  Google Maps:
  1. Crie uma chave no Google Cloud com a Maps JavaScript API e a Geocoding API habilitadas.
  2. Substitua o valor abaixo pela sua chave.
  3. Para ajustar a localização, altere STORE_ADDRESS.
*/
const GOOGLE_MAPS_API_KEY = "";
const STORE_ADDRESS = "Rua Pátio do Mercado, 38 - Centro, Feira Nova - PE, 55715-000, Brasil";
const STORE_NAME = "Ótica da Gente";

function initGoogleMap() {
  const mapElement = document.getElementById("googleMap");
  const mapCard = document.querySelector(".map-card");
  const fallback = document.getElementById("mapFallback");

  if (!mapElement || !window.google) return;

  const defaultCenter = { lat: -7.9509, lng: -35.3897 };

  const map = new google.maps.Map(mapElement, {
    center: defaultCenter,
    zoom: 17,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
  });

  const geocoder = new google.maps.Geocoder();

  geocoder.geocode({ address: STORE_ADDRESS }, (results, status) => {
    if (status !== "OK" || !results[0]) {
      if (fallback) {
        fallback.querySelector("small").textContent =
          "Não foi possível carregar a marcação automática. Use o botão “Como chegar” para abrir o Google Maps.";
      }
      return;
    }

    const position = results[0].geometry.location;
    map.setCenter(position);

    new google.maps.Marker({
      map,
      position,
      title: STORE_NAME,
      animation: google.maps.Animation.DROP,
    });

    if (mapCard) mapCard.classList.add("map-loaded");
  });
}

function loadGoogleMapsApi() {
  const mapElement = document.getElementById("googleMap");
  if (!mapElement || !GOOGLE_MAPS_API_KEY) return;

  window.initGoogleMap = initGoogleMap;

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initGoogleMap`;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

loadGoogleMapsApi();
