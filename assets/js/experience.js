"use strict";

document.addEventListener(
    "DOMContentLoaded",
    initializeExperience
);

function initializeExperience() {

    const stars = document.querySelectorAll(".rating__star");
    const ratingContainer = document.querySelector(".rating");

    let selectedRating = 0;

    // ------------------------------------------
    // Hover
    // ------------------------------------------

    stars.forEach((star, index) => {

        star.addEventListener("mouseenter", () => {

            if (selectedRating !== 0) return;

            highlightStars(index + 1);

        });

        // Click

        star.addEventListener(
            "click",
            handleRating
        );

    });

    // ------------------------------------------
    // Mouse Leave
    // ------------------------------------------

    ratingContainer.addEventListener("mouseleave", () => {

        if (selectedRating === 0) {

            clearStars();

        }

    });

    // ------------------------------------------
    // Click Handler
    // ------------------------------------------

    function handleRating(event) {

        selectedRating = Number(
            event.currentTarget.dataset.rating
        );

        highlightStars(selectedRating);

        sessionStorage.setItem(
            "ivaaraRating",
            selectedRating
        );

        setTimeout(() => {

            processRating(selectedRating);

        }, 400);

    }

}

// ==========================================
// Highlight Stars
// ==========================================

function highlightStars(rating) {

    const stars = document.querySelectorAll(".rating__star");

    stars.forEach((star, index) => {

        if (index < rating) {

            star.classList.add(
                "active",
                "pop"
            );

        } else {

            star.classList.remove(
                "active",
                "pop"
            );

        }

    });

}

// ==========================================
// Clear Stars
// ==========================================

function clearStars() {

    const stars = document.querySelectorAll(".rating__star");

    stars.forEach(star => {

        star.classList.remove(
            "active",
            "pop"
        );

    });

}

// ==========================================
// Redirect
// ==========================================

function processRating(rating) {

    if (rating >= 4) {

        window.location.href = "redirect.html";

        return;

    }

    window.location.href = "contact-us.html";

}