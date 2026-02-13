const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // remove active state
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const selected = tab.dataset.tab;

    cards.forEach((card) => {
      if (selected === "all" || card.dataset.category === selected) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

const modal = document.getElementById("detail-modal");
const closeModal = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").innerText;
    modalTitle.innerText = title;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});
closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("active");
});



document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");

  if (!music) { console.error("No #bgMusic element found"); return; }
  if (!toggle) { console.error("No #musicToggle element found"); return; }

  music.preload = "auto";
  music.volume = 0.6;

  let isPlaying = false;

  async function playMusic() {
    try {
      await music.play();
      isPlaying = true;
      toggle.innerText = "⏸";
      console.log("playing");
    } catch (err) {
      console.error("play() rejected:", err);
      toggle.innerText = "▶";
    }
  }

  function pauseMusic() {
    music.pause();
    isPlaying = false;
    toggle.innerText = "🎵";
    console.log("paused");
  }

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    console.log("music button clicked");
    if (isPlaying) pauseMusic();
    else playMusic();
  });
});


