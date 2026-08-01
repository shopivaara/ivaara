"use strict";

document.addEventListener(

    "DOMContentLoaded",

    initializeRedirect

);

function initializeRedirect(){

    const marketplace=

        sessionStorage.getItem(

            "ivaaraMarketplace"

        );

    if(!marketplace){

        window.location.href=

            "index.html";

        return;

    }

    redirectToMarketplace(

        marketplace

    );

}

function redirectToMarketplace(

    marketplace

){

    setTimeout(()=>{

        const url=

            getMarketplaceLink(

                marketplace

            );

        if(url){

            window.location.href=

                url;

        }

    },2000);

}

/* ==========================================================
   MARKETPLACE LINKS
========================================================== */

function getMarketplaceLink(marketplace) {

    const links = {

        amazon: "https://amzn.openinapp.co/ivaara",

        flipkart: "https://fkart.openinapp.co/ivaara",

        myntra: "https://myntra.openinapp.co/ivaara",

        ajio: "https://ajio.openinapp.link/ivaara",

        meesho: "https://meesho.openinapp.link/ivaara",

        nykaa: "https://nykaa.openinapp.link/ivaara",

        jiomart: "https://jiomart.openinapp.link/ivaara",

        limeroad: "https://limeroad.openinapp.link/ivaara/",
        limeroad: "https://www.limeroad.com/myaccount/orders",

        etsy: "https://openinapp.link/bx90m",

        ivaara: "https://ivaarastore.com"

    };

    return links[marketplace] || "index.html";

}