// =====================================
// PORTFOLIO POPUP FUNCTIONS
// =====================================

// Open selected category gallery
function toggleProjects(categoryId) {

    const selectedGallery =
        document.getElementById(categoryId);

    const overlay =
        document.getElementById("portfolio-overlay");

    if (!selectedGallery || !overlay) {
        return;
    }

    // Close all other galleries
    document.querySelectorAll(".project-gallery")
        .forEach(function(gallery) {
            gallery.classList.remove("active");
        });

    // Open selected gallery
    selectedGallery.classList.add("active");

    // Show dark background
    overlay.classList.add("active");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

    // Move keyboard focus to close button
    selectedGallery.querySelector(".close-gallery")?.focus();
}


// Close category gallery
function closeProjects() {

    // Close image first if it is open
    closeImage();

    document.querySelectorAll(".project-gallery")
        .forEach(function(gallery) {
            gallery.classList.remove("active");
        });

    const overlay =
        document.getElementById("portfolio-overlay");

    if (overlay) {
        overlay.classList.remove("active");
    }

    // Restore scrolling
    document.body.style.overflow = "";
}


// =====================================
// IMAGE LIGHTBOX FUNCTIONS
// =====================================

// Open a single enlarged image
function openImage(imageSrc, imageAlt) {

    const lightbox =
        document.getElementById("image-lightbox");

    const lightboxImg =
        document.getElementById("lightbox-img");

    const caption =
        document.getElementById("lightbox-caption");

    if (!lightbox || !lightboxImg || !caption) {
        return;
    }

    lightboxImg.src = imageSrc;
    lightboxImg.alt = imageAlt;

    caption.textContent = imageAlt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

    lightbox.querySelector(".close-lightbox")?.focus();
}


// Close enlarged image
function closeImage() {

    const lightbox =
        document.getElementById("image-lightbox");

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("active");

    const galleryOpen =
        document.querySelector(".project-gallery.active");

    // Keep background locked while gallery is open
    if (!galleryOpen) {
        document.body.style.overflow = "";
    } else {
        galleryOpen.querySelector(".close-gallery")?.focus();
    }
}


// =====================================
// CLICK PROJECT IMAGES
// =====================================

// Automatically make all project images clickable
document.querySelectorAll(".project-item img")
    .forEach(function(image) {

        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute(
            "aria-label",
            "Enlarge " + image.alt
        );

        image.addEventListener("click", function() {
            openImage(image.src, image.alt);
        });

        image.addEventListener("keydown", function(event) {
            if (event.key === "Enter" ||
                event.key === " ") {

                event.preventDefault();
                openImage(image.src, image.alt);
            }
        });

    });


// =====================================
// CLOSE POPUPS BY CLICKING OUTSIDE
// =====================================

// Click outside project gallery
document.getElementById("portfolio-overlay")
    ?.addEventListener("click", closeProjects);


// Click outside enlarged image
document.getElementById("image-lightbox")
    ?.addEventListener("click", function(event) {

        if (event.target === this) {
            closeImage();
        }

    });


// =====================================
// CLOSE POPUPS WITH ESCAPE KEY
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key !== "Escape") {
        return;
    }

    const lightbox =
        document.getElementById("image-lightbox");

    const gallery =
        document.querySelector(".project-gallery.active");

    // Close enlarged image first
    if (lightbox && lightbox.classList.contains("active")) {
        closeImage();
    }

    // Otherwise close category gallery
    else if (gallery) {
        closeProjects();
    }

});


