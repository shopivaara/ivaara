/* ==========================================================
   IVAARA Customer Experience Platform
   app.js
   Version : 1.0
========================================================== */

"use strict";

/* ==========================================================
   DOM READY
========================================================== */

document.addEventListener("DOMContentLoaded", initializeApp);

/* ==========================================================
   INITIALIZE
========================================================== */

function initializeApp() {

    initializeMarketplaceCards();

}

/* ==========================================================
   MARKETPLACE CARDS
========================================================== */

function initializeMarketplaceCards() {

    const cards = document.querySelectorAll(".marketplace__card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("click", handleMarketplaceSelection);

    });

}

/* ==========================================================
   MARKETPLACE CLICK
========================================================== */

function handleMarketplaceSelection(event) {

    const button = event.currentTarget;

    const marketplace = button.dataset.marketplace;

    if (!marketplace) return;

    saveMarketplace(marketplace);

    animateCard(button);

}

/* ==========================================================
   SAVE MARKETPLACE
========================================================== */

function saveMarketplace(marketplace) {

    sessionStorage.setItem(

        "ivaaraMarketplace",

        marketplace

    );

}

/* ==========================================================
   CARD ANIMATION
========================================================== */

function animateCard(card) {

    card.classList.add("card-selected");

    setTimeout(() => {

        navigateToExperience();

    }, 200);

}

/* ==========================================================
   NAVIGATION
========================================================== */

function navigateToExperience() {

    window.location.href = "experience.html";

}

/* ==========================================================
   GET SAVED MARKETPLACE
========================================================== */

function getSelectedMarketplace() {

    return sessionStorage.getItem(

        "ivaaraMarketplace"

    );

}

/* ==========================================================
   CLEAR MARKETPLACE
========================================================== */

function clearMarketplace() {

    sessionStorage.removeItem(

        "ivaaraMarketplace"

    );

}

/* ==========================================================
   DEBUG
========================================================== */

console.info(

    "IVAARA App Initialized"

);