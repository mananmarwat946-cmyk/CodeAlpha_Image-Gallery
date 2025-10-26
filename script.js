const gallery = document.querySelector(".gallery");
const filters = document.querySelectorAll(".filters button");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeBtn = lightbox.querySelector(".close");
const prevBtn = lightbox.querySelector(".prev");
const nextBtn = lightbox.querySelector(".next");

let currentIndex = 0;
let filteredImages = [];
const allImages = Array.from(gallery.querySelectorAll("img"));

// Initialize filteredImages with all images
filteredImages = allImages;

// Filter gallery images by category
filters.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button style
    filters.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    // Show/hide images based on filter
    filteredImages =
      filter === "all"
        ? allImages
        : allImages.filter((img) => img.dataset.category === filter);

    allImages.forEach((img) => {
      img.style.display = filteredImages.includes(img) ? "block" : "none";
    });
  });
});

// Open lightbox on image click
gallery.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG" && e.target.style.display !== "none") {
    currentIndex = filteredImages.indexOf(e.target);
    openLightbox();
  }
});

function openLightbox() {
  updateLightboxImage();
  lightbox.style.display = "flex";
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeLightbox() {
  lightbox.style.display = "none";
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateLightboxImage() {
  const img = filteredImages[currentIndex];
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
}

// Navigation buttons
prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightboxImage();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  updateLightboxImage();
});

// Close lightbox
closeBtn.addEventListener("click", closeLightbox);

// Close lightbox on clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard navigation support
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "Escape") {
      closeLightbox();
    }
  }
});
