/* Minecraft Fan Hub Interactivity & Effects */
document.addEventListener("DOMContentLoaded", () => {
  injectParticleCanvas();
  spawnParticles();
  initRevealBlocks();
  initFloatingNav();
  initGalleryModals();
  initModPreview();
  initIdeaGenerator();
});

/**
 * Create the particle container if it does not exist yet.
 */
function injectParticleCanvas() {
  if (document.querySelector(".particles")) return;
  const container = document.createElement("div");
  container.className = "particles";
  container.setAttribute("aria-hidden", "true");
  document.body.appendChild(container);
}

/**
 * Generate cube-like particles that drift upward in the background.
 */
function spawnParticles() {
  const container = document.querySelector(".particles");
  if (!container || prefersReducedMotion()) return;

  const totalParticles = Math.min(40, Math.max(24, Math.floor(window.innerWidth / 40)));
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalParticles; i += 1) {
    const particle = document.createElement("div");
    particle.className = "particle";

    const startLeft = Math.random() * 100;
    const delay = Math.random() * 18;
    const duration = 14 + Math.random() * 12;
    const scale = 0.6 + Math.random() * 0.9;

    particle.style.left = `${startLeft}%`;
    particle.style.bottom = `${Math.random() * 40}vh`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay * -1}s`;
    particle.style.transform = `scale(${scale})`;

    fragment.appendChild(particle);
  }

  container.appendChild(fragment);
}

/**
 * Fade in & scale up elements when they enter the viewport.
 */
function initRevealBlocks() {
  const elements = document.querySelectorAll(".reveal-block");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Apply a subtle floating animation to the navigation bar on scroll.
 */
function initFloatingNav() {
  const header = document.querySelector("header");
  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  const update = () => {
    const currentY = window.scrollY;
    const delta = Math.min(12, Math.max(-12, lastScrollY - currentY));
    header.style.transform = `translateY(${delta > 0 ? 4 : 0}px)`;
    header.style.transition = "transform 0.2s ease";
    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  });
}

/**
 * Enable modal view for gallery images (builds page).
 */
function initGalleryModals() {
  const gallery = document.querySelector(".gallery-grid");
  if (!gallery) return;

  let modal = document.querySelector(".modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
      <button class="pixel-button modal-close" type="button">Close</button>
      <img src="" alt="Minecraft build screenshot" />
    `;
    document.body.appendChild(modal);
  }

  const modalImage = modal.querySelector("img");
  const closeButton = modal.querySelector(".modal-close");

  gallery.addEventListener("click", (event) => {
    const target = event.target;
    if (target && target.matches("img")) {
      modalImage.src = target.src;
      modalImage.alt = target.alt || "Minecraft build screenshot";
      modal.classList.add("is-visible");
    }
  });

  closeButton.addEventListener("click", () => hideModal(modal));

  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal(modal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-visible")) {
      hideModal(modal);
    }
  });
}

function hideModal(modal) {
  modal.classList.remove("is-visible");
  const modalImage = modal.querySelector("img");
  if (modalImage) modalImage.src = "";
}

/**
 * Check whether the user prefers reduced motion.
 */
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Display the selected MOD thumbnail inside a framed preview.
 */
function initModPreview() {
  const previewSection = document.querySelector(".mod-preview");
  const thumbnails = document.querySelectorAll(".card img.mod-thumb");
  if (!previewSection || !thumbnails.length) return;

  const frameImage = previewSection.querySelector(".mod-preview__frame img");
  const closeButton = previewSection.querySelector(".mod-preview__close");

  const showPreview = (img) => {
    frameImage.src = img.src;
    frameImage.alt = img.alt || "選択されたMODのプレビュー画像";
    previewSection.classList.add("is-visible");
    previewSection.removeAttribute("hidden");
    previewSection.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const hidePreview = () => {
    previewSection.classList.remove("is-visible");
    previewSection.setAttribute("hidden", "");
    frameImage.src = "";
  };

  thumbnails.forEach((img) => {
    img.addEventListener("click", () => showPreview(img));
  });

  if (closeButton) {
    closeButton.addEventListener("click", hidePreview);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && previewSection.classList.contains("is-visible")) {
      hidePreview();
    }
  });
}

/**
 * Generate a random Minecraft-inspired activity idea on demand.
 */
function initIdeaGenerator() {
  const container = document.querySelector(".idea-generator");
  if (!container) return;

  const output = container.querySelector(".idea-output");
  const trigger = container.querySelector("[data-idea-trigger]");
  if (!output || !trigger) return;

  const ideas = [
    "小さな村を要塞化して襲撃イベントに備えつつ、トラップの自動化にも挑戦しよう。",
    "ネザーの玄武岩デルタで素材を集め、地上に産業棟を建築してみよう。",
    "海底神殿を水抜きして、アクアリウム風の拠点にリノベーションするのはどう？",
    "お気に入りのバイオームで1チャンク内に機能的なマイクラ基地を詰め込んでみよう。",
    "天空に浮遊庭園を作り、毎日異なる花を植え替えてスクリーンショットを撮影しよう。",
    "廃坑を再開拓して、レール輸送網と小さな拠点を各所に設置しよう。",
    "データパックを使わずにレッドストーン回路だけで音楽装置を組み上げてみよう。",
    "敵対モブの頭を集める実績を目指して、適切なエンチャント装備をクラフトしよう。",
    "洞窟と崖アップデートの鍾乳洞を活かして、洞窟リゾートホテルをデザインしよう。"
  ];

  trigger.addEventListener("click", () => {
    const idea = ideas[Math.floor(Math.random() * ideas.length)];
    output.textContent = idea;
  });

  // Show an initial idea
  trigger.click();
}
