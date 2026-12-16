const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const photo = (name, alt) => ({ src: `public/assets/${name}`, alt });

const branches = {
  sghh1: {
    name: "Sai Gon Heat Hotel 1",
    address: "65–67 Đường số 19, Khu phố 3, Phường An Khánh, Thành phố Hồ Chí Minh, Việt Nam",
    map: "https://maps.app.goo.gl/ZZGDniFR2HHVN7sf6",
    phoneHref: "tel:+84981223657",
    zalo: "https://zalo.me/0981223657",
    zaloPhoneDisplay: "+84 981 223 657",
    propertyPhoto: photo("branch-sghh-1-2026.jpg", "The blue-glass facade of Sai Gon Heat Hotel 1"),
    rooms: [
      {
        name: "VIP",
        description: "A spacious room with a lounge area and broad windows.",
        rates: [450000, 150000, 920000, 1280000],
        photos: [
          photo("room-sghh1-vip-1.jpg", "Sai Gon Heat Hotel 1 VIP room with a broad window and lounge area"),
          photo("room-sghh1-vip-2.jpg", "A second view of a Sai Gon Heat Hotel 1 VIP room"),
        ],
      },
      {
        name: "Deluxe",
        description: "A warm wood-accented room with a bed and green lounge seating.",
        rates: [380000, 120000, 720000, 880000],
        photos: [
          photo("room-sghh1-deluxe-1.jpg", "Sai Gon Heat Hotel 1 Deluxe room with a bed and green lounge seating"),
          photo("room-sghh1-deluxe-2.jpg", "A second view of a Sai Gon Heat Hotel 1 Deluxe room"),
        ],
      },
      {
        name: "Superior",
        description: "A light-filled room with a broad window and a separate seating area.",
        rates: [280000, 80000, 450000, 560000],
        photos: [
          photo("room-sghh1-superior-1.jpg", "Sai Gon Heat Hotel 1 Superior room with a broad window and seating"),
          photo("room-sghh1-superior-2.jpg", "A second view of a Sai Gon Heat Hotel 1 Superior room"),
        ],
      },
      {
        name: "Standard",
        description: "A bright room with a wide bed and warm wood accents.",
        rates: [200000, 70000, 320000, 390000],
        photos: [
          photo("room-sghh1-standard-1.jpg", "Sai Gon Heat Hotel 1 Standard room with a wide bed and warm wood accents"),
          photo("room-sghh1-standard-2.jpg", "A second view of a Sai Gon Heat Hotel 1 Standard room"),
        ],
      },
    ],
  },
  sghh2: {
    name: "Sai Gon Heat Hotel 2",
    address: "63/15 Đường số 19, An Khánh, Thành phố Hồ Chí Minh 71109, Việt Nam",
    map: "https://maps.app.goo.gl/UdBe2VYKHbRbHNLSA",
    phoneHref: "tel:+84976213657",
    zalo: "https://zalo.me/0976213657",
    zaloPhoneDisplay: "+84 976 213 657",
    propertyPhoto: photo("branch-sghh-2-exterior.jpg", "An elevated view of Sai Gon Heat Hotel 2"),
    rooms: [
      {
        name: "Family",
        description: "A wide room with multiple sleeping spaces and a shared sitting area.",
        rates: [600000, 200000, 1600000, 2000000],
        photos: [
          photo("room-sghh2-family-1.jpg", "Sai Gon Heat Hotel 2 Family room with multiple sleeping spaces"),
          photo("room-sghh2-family-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Family room"),
        ],
      },
      {
        name: "Suite",
        description: "An open-plan room with a separate sitting area.",
        rates: [500000, 150000, 960000, 1200000],
        photos: [
          photo("room-sghh2-suite-1.jpg", "Sai Gon Heat Hotel 2 Suite with an open-plan sitting area"),
          photo("room-sghh2-suite-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Suite"),
        ],
      },
      {
        name: "VIP",
        description: "A generous room with a lounge and warm wood finishes.",
        rates: [450000, 120000, 860000, 1080000],
        photos: [
          photo("room-sghh2-vip-1.jpg", "Sai Gon Heat Hotel 2 VIP room with a lounge and warm wood finishes"),
          photo("room-sghh2-vip-2.jpg", "A second view of a Sai Gon Heat Hotel 2 VIP room"),
        ],
      },
      {
        name: "Premium",
        description: "A quiet wood-accented room with a large bed and seating.",
        rates: [380000, 110000, 760000, 950000],
        photos: [
          photo("room-sghh2-premium-1.jpg", "Sai Gon Heat Hotel 2 Premium room with wood accents and a large bed"),
          photo("room-sghh2-premium-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Premium room"),
        ],
      },
      {
        name: "Deluxe",
        description: "A bright room with broad windows, a bed and a sitting area.",
        rates: [320000, 100000, 630000, 790000],
        photos: [
          photo("room-sghh2-deluxe-1.jpg", "Sai Gon Heat Hotel 2 Deluxe room with broad windows and a sitting area"),
          photo("room-sghh2-deluxe-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Deluxe room"),
        ],
      },
      {
        name: "Superior",
        description: "A warm wood palette with a separate desk and window-side seating.",
        rates: [260000, 80000, 520000, 650000],
        photos: [
          photo("room-sghh2-superior-1.jpg", "Sai Gon Heat Hotel 2 Superior room with a desk and window-side seating"),
          photo("room-sghh2-superior-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Superior room"),
        ],
      },
      {
        name: "Standard",
        description: "A clean-lined room with a low wood bed frame and simple furnishings.",
        rates: [220000, 70000, 420000, 520000],
        photos: [
          photo("room-sghh2-standard-1.jpg", "Sai Gon Heat Hotel 2 Standard room with a low wood bed frame"),
          photo("room-sghh2-standard-2.jpg", "A second view of a Sai Gon Heat Hotel 2 Standard room"),
        ],
      },
    ],
  },
};

/* INTRO ANIMATION - do not remove */
const intro = document.querySelector("#intro");
const skipIntro = document.querySelector("#skip-intro");
const enterSite = document.querySelector("#enter-site");
const heroSlides = [...document.querySelectorAll(".hero-image")];
const mobileMenuToggle = document.querySelector("#mobile-menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const branchPanel = document.querySelector("#branch-panel");
const branchName = document.querySelector("#branch-name");
const branchMapLink = document.querySelector("#branch-map-link");
const branchAddress = document.querySelector("#branch-address");
const branchPhone = document.querySelector("#branch-phone");
const branchCallLink = document.querySelector("#branch-call-link");
const branchZaloLink = document.querySelector("#branch-zalo-link");
const branchDirectionsLink = document.querySelector("#branch-directions");
const branchImage = document.querySelector("#branch-image");
const branchDetailImage = document.querySelector("#branch-detail-image");
const roomBookingButton = document.querySelector("#room-booking-button");
const roomArc = document.querySelector("#room-arc");
const roomName = document.querySelector("#room-name");
const roomBranchName = document.querySelector("#room-branch-name");
const roomDescription = document.querySelector("#room-description");
const roomCount = document.querySelector("#room-count");
const roomPrevious = document.querySelector("#room-previous");
const roomNext = document.querySelector("#room-next");
const roomPricePrimary = document.querySelector("#room-price-primary");
const roomDetail = document.querySelector(".room-detail");
const galleryDialog = document.querySelector("#gallery-dialog");
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryStage = document.querySelector(".lightbox-stage");
const mascot = document.querySelector("#mascot-companion");
const mascotWidget = document.querySelector("#mascot-widget");
const mascotMenu = document.querySelector("#mascot-menu");
const mascotZaloLink = document.querySelector("#mascot-zalo-link");
const scrollProgressValue = document.querySelector("#scroll-progress-value");

let introTimer;
let introRemovalTimer;
let introIsLeaving = false;
let revealHeroAfterIntro = () => {};
let heroSlideIndex = 0;
let heroSlideTimer;
let selectedBranchId = "sghh1";
let selectedRoomIndex = 0;
let roomPointerStart = null;
let roomWheelTimer;
let suppressRoomClick = false;
let currentGallery = [];
let currentImageIndex = 0;
let galleryTouchStart = null;
let idleMoodTimer;
let idleMoodIndex = 0;
let scrollUpdateFrame = 0;
let mascotMenuCloseTimer;
let mascotMenuFocusTimer;

function dismissIntro() {
  if (!intro || introIsLeaving) return;
  introIsLeaving = true;
  window.clearTimeout(introTimer);
  window.clearTimeout(introRemovalTimer);
  document.body.classList.remove("intro-open");
  intro.classList.add("is-leaving");
  introRemovalTimer = window.setTimeout(() => {
    intro.hidden = true;
    intro.classList.remove("is-leaving");
    introIsLeaving = false;
    revealHeroAfterIntro();
  }, reducedMotion ? 0 : 550);
}

if (intro) {
  skipIntro?.addEventListener("click", dismissIntro);
  enterSite?.addEventListener("click", dismissIntro);
  introTimer = window.setTimeout(dismissIntro, reducedMotion ? 100 : 2700);
}

function closeMobileMenu() {
  if (!mobileMenu || !mobileMenuToggle) return;
  mobileMenu.hidden = true;
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  mobileMenuToggle.setAttribute("aria-label", "Open menu");
}

mobileMenuToggle?.addEventListener("click", () => {
  if (!mobileMenu) return;
  const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
  mobileMenu.hidden = isExpanded;
  mobileMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
  mobileMenuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
});
mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
    if (galleryDialog?.open) galleryDialog.close();
    if (intro && !intro.hidden) dismissIntro();
    if (mascot?.getAttribute("aria-expanded") === "true") {
      setBookingMenu(false);
      mascot.focus();
    }
  }
});

const staticGalleryButtons = [...document.querySelectorAll("[data-gallery-static]")];

function getStaticGalleryItems() {
  const uniqueItems = new Map();
  staticGalleryButtons.forEach((button) => {
    const image = button.querySelector("img");
    if (!image) return;
    const src = image.currentSrc || image.src;
    if (!uniqueItems.has(src)) {
      uniqueItems.set(src, {
        src,
        alt: image.alt,
        caption: button.dataset.caption ?? "",
      });
    }
  });
  return [...uniqueItems.values()];
}

function renderGalleryImage(index) {
  if (!currentGallery.length || !galleryImage || !galleryCaption || !galleryCounter) return;
  currentImageIndex = (index + currentGallery.length) % currentGallery.length;
  const image = currentGallery[currentImageIndex];
  galleryImage.alt = image.alt;
  galleryCaption.textContent = image.caption;
  galleryCounter.textContent = `${currentImageIndex + 1} / ${currentGallery.length}`;
  galleryImage.classList.add("is-transitioning");
  galleryImage.onload = () => galleryImage.classList.remove("is-transitioning");
  galleryImage.onerror = () => {
    galleryImage.classList.remove("is-transitioning");
    console.error(`Unable to load gallery image: ${image.src}`);
  };
  galleryImage.src = image.src;
  if (galleryImage.complete && galleryImage.naturalWidth > 0) {
    requestAnimationFrame(() => galleryImage.classList.remove("is-transitioning"));
  }

  const showArrows = currentGallery.length > 1;
  document.querySelector("#gallery-prev").hidden = !showArrows;
  document.querySelector("#gallery-next").hidden = !showArrows;
}

function openGallery(items, index = 0) {
  if (!galleryDialog || typeof galleryDialog.showModal !== "function" || !items.length) return;
  currentGallery = items;
  renderGalleryImage(index);
  galleryDialog.showModal();
  setMascotMood("playful");
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-gallery-static]");
  if (!button) return;
  const image = button.querySelector("img");
  if (!image) return;
  const items = getStaticGalleryItems();
  const source = image.currentSrc || image.src;
  const index = items.findIndex((item) => item.src === source);
  openGallery(items, Math.max(index, 0));
});

document.querySelector("#gallery-close")?.addEventListener("click", () => galleryDialog?.close());
document.querySelector("#gallery-prev")?.addEventListener("click", () => renderGalleryImage(currentImageIndex - 1));
document.querySelector("#gallery-next")?.addEventListener("click", () => renderGalleryImage(currentImageIndex + 1));
galleryDialog?.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});
galleryDialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") renderGalleryImage(currentImageIndex - 1);
  if (event.key === "ArrowRight") renderGalleryImage(currentImageIndex + 1);
});
galleryStage?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") galleryTouchStart = event.clientX;
});
galleryStage?.addEventListener("pointerup", (event) => {
  if (galleryTouchStart === null) return;
  const movement = event.clientX - galleryTouchStart;
  galleryTouchStart = null;
  if (Math.abs(movement) > 60) renderGalleryImage(currentImageIndex + (movement < 0 ? 1 : -1));
});

function activeBranch() {
  return branches[selectedBranchId];
}

function activeRoom() {
  return activeBranch().rooms[selectedRoomIndex];
}

function openActiveRoomGallery() {
  const branch = activeBranch();
  const room = activeRoom();
  const photos = room.photos.map((roomPhoto, index) => ({
    ...roomPhoto,
    caption: `${branch.name} · ${room.name} · Photograph ${index + 1}`,
  }));
  openGallery(photos);
}

function getRoomOffset(index, selectedIndex) {
  return index - selectedIndex;
}

function formatRate(amount) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}

function renderBranchOverview() {
  const branch = activeBranch();
  branchPanel.classList.add("is-changing");
  branchName.textContent = branch.name;
  branchMapLink.href = branch.map;
  branchMapLink.setAttribute("aria-label", `Google Maps directions to ${branch.name}: ${branch.address}`);
  branchDirectionsLink.href = branch.map;
  branchDirectionsLink.setAttribute("aria-label", `Get directions to ${branch.name}`);
  branchAddress.textContent = branch.address;
  branchPhone.textContent = branch.zaloPhoneDisplay;
  branchCallLink.href = branch.phoneHref;
  branchCallLink.setAttribute("aria-label", `Call ${branch.name} at ${branch.zaloPhoneDisplay}`);
  branchZaloLink.href = branch.zalo;
  branchZaloLink.setAttribute("aria-label", `Open ${branch.name} on Zalo`);
  mascotZaloLink.href = branch.zalo;
  mascotZaloLink.setAttribute("aria-label", `Contact ${branch.name} on Zalo at ${branch.zaloPhoneDisplay}`);
  branchImage.src = branch.propertyPhoto.src;
  branchImage.alt = branch.propertyPhoto.alt;
  branchPanel.setAttribute("aria-labelledby", `tab-${selectedBranchId}`);
  requestAnimationFrame(() => requestAnimationFrame(() => branchPanel.classList.remove("is-changing")));
}

function createRoomButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "room-arc-item";
  const image = document.createElement("img");
  image.alt = "";
  image.loading = "lazy";
  const overlay = document.createElement("span");
  overlay.className = "room-arc-overlay";
  const label = document.createElement("span");
  label.className = "room-arc-label";
  const price = document.createElement("span");
  price.className = "room-arc-price";
  const galleryHint = document.createElement("span");
  galleryHint.className = "room-arc-gallery-hint";
  galleryHint.textContent = "View Photos ↗";
  const imageFrame = document.createElement("span");
  imageFrame.className = "room-arc-image";
  overlay.append(label, price);
  imageFrame.append(image, overlay);
  button.append(imageFrame, galleryHint);
  return button;
}

function updateRoomButton(button, room, index, offset) {
  const distance = Math.abs(offset);
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const angleStep = isMobile ? 32 : 28;
  const arcReach = isMobile ? 38 : 43;
  const angle = offset * angleStep;
  const radians = (angle * Math.PI) / 180;
  const active = offset === 0;
  const arcY = 48 + (1 - Math.cos(radians)) * 22;
  const image = button.querySelector("img");
  const label = button.querySelector(".room-arc-label");
  const price = button.querySelector(".room-arc-price");
  const galleryHint = button.querySelector(".room-arc-gallery-hint");

  button.dataset.roomIndex = String(index);
  button.dataset.arcOffset = String(offset);
  button.dataset.distance = String(distance);
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute(
    "aria-label",
    `${room.name}, overnight ${formatRate(room.rates[2])}, ${active ? "open its photos" : "select and open its photos"}`,
  );
  button.style.setProperty("--arc-x", `${50 + Math.sin(radians) * arcReach}%`);
  button.style.setProperty("--arc-y", `${arcY}%`);
  button.style.setProperty("--arc-yaw", `${-offset * 10}deg`);
  button.style.setProperty("--arc-tilt", `${offset * 3.5}deg`);
  button.style.setProperty("--arc-z", String(10 - distance));
  image.src = room.photos[0].src;
  image.alt = "";
  label.textContent = room.name;
  price.textContent = formatRate(room.rates[2]);
  galleryHint.textContent = active ? "View Photos ↗" : "";
}

function renderRoomArc() {
  if (!roomArc) return;
  const branch = activeBranch();
  const rooms = branch.rooms;
  const existingButtons = new Map(
    [...roomArc.querySelectorAll("[data-room-index]")].map((button) => [Number(button.dataset.roomIndex), button]),
  );
  roomArc.dataset.roomCount = String(rooms.length);
  roomArc.setAttribute("aria-label", `Room categories at ${branch.name}`);
  rooms.forEach((room, index) => {
    const offset = getRoomOffset(index, selectedRoomIndex);
    const button = existingButtons.get(index) ?? createRoomButton();
    updateRoomButton(button, room, index, offset);
    if (button.parentElement !== roomArc) roomArc.append(button);
    existingButtons.delete(index);
  });
  existingButtons.forEach((button) => button.remove());
}

function renderRoomDetails() {
  const branch = activeBranch();
  const room = activeRoom();
  roomDetail.classList.add("is-changing");
  roomBranchName.textContent = branch.name;
  roomName.textContent = room.name;
  roomDescription.textContent = room.description;
  roomCount.textContent = `Room ${selectedRoomIndex + 1} of ${branch.rooms.length}`;
  roomPricePrimary.textContent = formatRate(room.rates[2]);
  branchDetailImage.src = room.photos[1]?.src ?? room.photos[0].src;
  branchDetailImage.alt = `A view of the ${room.name} room at ${branch.name}`;
  requestAnimationFrame(() => roomDetail.classList.remove("is-changing"));
}

function renderRooms() {
  renderRoomArc();
  renderRoomDetails();
  roomBookingButton.setAttribute("aria-label", `Ask about ${activeRoom().name} at ${activeBranch().name} on Zalo`);
  roomPrevious.disabled = selectedRoomIndex === 0;
  roomNext.disabled = selectedRoomIndex === activeBranch().rooms.length - 1;
  document.querySelectorAll("[data-branch-tab]").forEach((tab) => {
    const selected = tab.dataset.branchTab === selectedBranchId;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
}

function selectRoom(index) {
  const rooms = activeBranch().rooms;
  const nextIndex = Math.max(0, Math.min(index, rooms.length - 1));
  if (nextIndex === selectedRoomIndex) return;
  selectedRoomIndex = nextIndex;
  renderRooms();
  setMascotMood("excited");
}

function selectBranch(branchId) {
  if (!branches[branchId] || branchId === selectedBranchId) {
    return;
  }
  selectedBranchId = branchId;
  selectedRoomIndex = 0;
  renderBranchOverview();
  renderRooms();
  setMascotMood("welcoming");
}

roomArc?.addEventListener("click", (event) => {
  if (suppressRoomClick) return;
  const button = event.target.closest("[data-room-index]");
  if (!button) return;
  selectRoom(Number(button.dataset.roomIndex));
  openActiveRoomGallery();
});

roomArc?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  roomPointerStart = {
    x: event.clientX,
    lastX: event.clientX,
    lastTime: performance.now(),
    roomIndex: event.target.closest("[data-room-index]")?.dataset.roomIndex,
  };
});
roomArc?.addEventListener("pointermove", (event) => {
  if (!roomPointerStart) return;
  const delta = event.clientX - roomPointerStart.x;
  if (Math.abs(delta) < 6) return;
  if (!roomArc.hasPointerCapture(event.pointerId)) roomArc.setPointerCapture(event.pointerId);
  event.preventDefault();
  roomArc.dataset.dragging = "true";
  roomArc.style.setProperty("--drag-offset", `${delta * 0.16}px`);
  roomPointerStart.velocity = (event.clientX - roomPointerStart.lastX) / Math.max(1, performance.now() - roomPointerStart.lastTime);
  roomPointerStart.lastX = event.clientX;
  roomPointerStart.lastTime = performance.now();
});
roomArc?.addEventListener("pointerup", (event) => {
  if (!roomPointerStart) return;
  const delta = event.clientX - roomPointerStart.x;
  const velocity = Math.abs(roomPointerStart.velocity ?? 0);
  const dragged = Math.abs(delta) > 36;
  const direction = delta < 0 ? 1 : -1;
  const steps = Math.min(3, Math.max(1, Math.round(Math.abs(delta) / 150) + (velocity > 0.8 ? 1 : 0)));
  const clickedRoomIndex = roomPointerStart.roomIndex;
  roomPointerStart = null;
  delete roomArc.dataset.dragging;
  roomArc.style.removeProperty("--drag-offset");
  if (dragged) {
    suppressRoomClick = true;
    window.setTimeout(() => { suppressRoomClick = false; }, 250);
    selectRoom(selectedRoomIndex + direction * steps);
  } else if (clickedRoomIndex !== undefined) {
    selectRoom(Number(clickedRoomIndex));
  }
});
roomArc?.addEventListener("pointercancel", () => {
  roomPointerStart = null;
  delete roomArc.dataset.dragging;
  roomArc.style.removeProperty("--drag-offset");
});
roomArc?.addEventListener("wheel", (event) => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
  if (Math.abs(delta) < 12) return;
  event.preventDefault();
  if (roomWheelTimer) return;
  selectRoom(selectedRoomIndex + (delta > 0 ? 1 : -1));
  roomWheelTimer = window.setTimeout(() => { roomWheelTimer = undefined; }, 260);
}, { passive: false });
roomArc?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    selectRoom(selectedRoomIndex + 1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    selectRoom(selectedRoomIndex - 1);
  }
});
document.querySelector("#room-previous")?.addEventListener("click", () => selectRoom(selectedRoomIndex - 1));
document.querySelector("#room-next")?.addEventListener("click", () => selectRoom(selectedRoomIndex + 1));
document.querySelectorAll("[data-branch-tab]").forEach((tab) => {
  tab.addEventListener("click", () => selectBranch(tab.dataset.branchTab));
});
document.querySelector(".branch-tabs")?.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const branchId = selectedBranchId === "sghh1" ? "sghh2" : "sghh1";
  selectBranch(branchId);
  document.querySelector(`[data-branch-tab="${branchId}"]`)?.focus();
});
function showHeroSlide(index) {
  if (!heroSlides.length) return;
  heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === heroSlideIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    slide.tabIndex = active ? 0 : -1;
  });
}

function startHeroSlideshow() {
  if (reducedMotion || heroSlides.length < 2 || document.hidden) return;
  window.clearInterval(heroSlideTimer);
  heroSlideTimer = window.setInterval(() => showHeroSlide(heroSlideIndex + 1), 6500);
}

startHeroSlideshow();
renderBranchOverview();
renderRooms();

const idleMoods = ["happy", "excited", "playful", "welcoming"];

function setMascotMood(mood, resumeIdle = true) {
  if (!mascot) return;
  mascot.dataset.mood = mood;
  window.clearTimeout(idleMoodTimer);
  if (resumeIdle && !reducedMotion) {
    idleMoodTimer = window.setTimeout(cycleMascotMood, 5200);
  }
}

function cycleMascotMood() {
  if (!mascot || reducedMotion) return;
  if (!document.hidden && mascot.getAttribute("aria-expanded") !== "true") {
    const mood = idleMoods[idleMoodIndex % idleMoods.length];
    idleMoodIndex += 1;
    setMascotMood(mood, false);
  }
  idleMoodTimer = window.setTimeout(cycleMascotMood, 5200);
}

function setBookingMenu(open, focusLink = false) {
  if (!mascot || !mascotWidget || !mascotMenu) return;
  window.clearTimeout(mascotMenuCloseTimer);
  window.clearTimeout(mascotMenuFocusTimer);
  mascotWidget.dataset.open = open ? "true" : "closing";
  mascot.setAttribute("aria-expanded", String(open));
  mascot.setAttribute("aria-label", open ? "Close booking contacts" : "Open booking contacts");
  mascotMenu.setAttribute("aria-hidden", String(!open));
  setMascotMood(open ? "excited" : "happy");
  if (!open) {
    mascotMenuCloseTimer = window.setTimeout(
      () => { mascotWidget.dataset.open = "false"; },
      reducedMotion ? 0 : 240,
    );
  }
  if (open && focusLink) {
    mascotMenuFocusTimer = window.setTimeout(
      () => mascotMenu.querySelector("a")?.focus({ preventScroll: true }),
      100,
    );
  }
}

mascot?.addEventListener("click", () => {
  setBookingMenu(mascot.getAttribute("aria-expanded") !== "true");
});
roomBookingButton?.addEventListener("click", () => setBookingMenu(true, true));
mascotMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setBookingMenu(false));
});
document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (
    mascot?.getAttribute("aria-expanded") === "true"
    && !mascotWidget?.contains(target)
    && !target?.closest("[data-booking-trigger]")
  ) {
    setBookingMenu(false);
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.clearTimeout(idleMoodTimer);
    window.clearInterval(heroSlideTimer);
  } else if (!reducedMotion) {
    idleMoodTimer = window.setTimeout(cycleMascotMood, 5200);
    startHeroSlideshow();
  }
});

const parallaxImages = new Set();

function updateScrollEffects() {
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? Math.min(1, window.scrollY / scrollRange) : 0;
  scrollProgressValue?.style.setProperty("transform", `scaleX(${progress})`);

  parallaxImages.forEach((image) => {
    const bounds = image.getBoundingClientRect();
    const distance = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
    const offset = Math.max(-8, Math.min(8, -distance * 12));
    image.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
  });
}

function scheduleScrollEffects() {
  if (scrollUpdateFrame) return;
  scrollUpdateFrame = window.requestAnimationFrame(() => {
    scrollUpdateFrame = 0;
    updateScrollEffects();
  });
}

window.addEventListener("scroll", scheduleScrollEffects, { passive: true });
window.addEventListener("resize", scheduleScrollEffects);
updateScrollEffects();

if ("IntersectionObserver" in window) {
  const navigationLinks = [...document.querySelectorAll(".main-nav a[href^='#'], .mobile-menu a[href^='#']")];
  const navigationTargets = ["home", "locations", "rooms", "gallery", "contact"]
    .map((id) => document.getElementById(id))
    .filter((target) => target instanceof HTMLElement);
  const targetVisibility = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => targetVisibility.set(entry.target, entry));
    const visibleTargets = [...targetVisibility.values()].filter((entry) => entry.isIntersecting);
    if (!visibleTargets.length) return;
    visibleTargets.sort((a, b) => {
      const activeLine = window.innerHeight * 0.3;
      const aDistance = Math.abs(a.target.getBoundingClientRect().top - activeLine);
      const bDistance = Math.abs(b.target.getBoundingClientRect().top - activeLine);
      return aDistance - bDistance;
    });
    const activeSectionId = visibleTargets[0].target.id;
    const activeHash = `#${activeSectionId}`;
    navigationLinks.forEach((link) => {
      if (link.getAttribute("href") === activeHash) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (mascotWidget) {
      const sectionChanged = mascotWidget.dataset.section !== activeSectionId;
      mascotWidget.dataset.section = activeSectionId;
      mascotWidget.classList.toggle("is-hero-hidden", activeSectionId === "home");
      if (sectionChanged && activeSectionId !== "home") {
        const sectionMoods = {
          locations: "welcoming",
          rooms: "curious",
          gallery: "playful",
          contact: "happy",
        };
        setMascotMood(sectionMoods[activeSectionId] ?? "happy");
      }
    }
  }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
  navigationTargets.forEach((target) => sectionObserver.observe(target));

  if (!reducedMotion) {
    const parallaxObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const image = entry.target;
        if (!(image instanceof HTMLImageElement)) return;
        if (entry.isIntersecting) {
          parallaxImages.add(image);
          image.classList.add("is-parallax-visible");
          scheduleScrollEffects();
        } else {
          parallaxImages.delete(image);
          image.classList.remove("is-parallax-visible");
          image.style.removeProperty("--parallax-y");
        }
      });
    }, { rootMargin: "12% 0px 12% 0px" });
    document.querySelectorAll(".branch-photo img, .branch-detail-photo img, .gallery-photo img").forEach((image) => {
      parallaxObserver.observe(image);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    const revealGroups = {
      home: [".hero-copy"],
      locations: [
        ".branch-tabs",
        ".branch-photo",
        ".branch-detail-photo",
        ".branch-summary h2",
        ".branch-contact-details",
        ".room-discovery-heading",
        ".room-visual",
      ],
      gallery: [".gallery-heading", ".gallery-photo-main", ".gallery-photo-window", ".gallery-photo-exterior"],
      contact: [".contact-heading", ".contact-branch", ".social-link"],
    };
    document.querySelectorAll("[data-reveal]").forEach((section) => {
      section.classList.add("reveal");
      let itemIndex = 0;
      (revealGroups[section.id] ?? []).forEach((selector) => {
        section.querySelectorAll(selector).forEach((element) => {
          if (!(element instanceof HTMLElement)) return;
          element.classList.add("section-reveal-item");
          element.style.transitionDelay = `${itemIndex * 90}ms`;
          itemIndex += 1;
        });
      });
      if (section.id === "home" && intro && !intro.hidden) {
        revealHeroAfterIntro = () => revealObserver.observe(section);
      } else {
        revealObserver.observe(section);
      }
    });
  }
}

