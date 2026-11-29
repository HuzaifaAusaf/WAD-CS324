
document.addEventListener("DOMContentLoaded", function () {

    
    const currentPath = window.location.pathname;

    const isSubPage = currentPath.toLowerCase().includes("/pages/htmlpages/");

  
    let path = "";

    if (isSubPage) {
        path = "../../";
    }

    
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");

    
    const currentPage = currentPath.split("/").pop();

  
    const logo = document.createElement("a");
    logo.className = "logo";
    logo.href = path + "Pages/HTMLpages/HTMLPage2.html";
    logo.textContent = "EV Hub";

    
    const menuButton = document.createElement("button");
    menuButton.className = "menu-button";
    menuButton.textContent = "☰";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.setAttribute("aria-expanded", "false");

    
    const nav = document.createElement("nav");
    nav.className = "main-nav";
    nav.setAttribute("aria-label", "Main navigation");

    const navLinks = [
        {
            text: "Home",
            href: path + "Pages/HTMLpages/HTMLPage2.html",
            page: "HTMLPage2.html"
        },
        {
            text: "Browse EVs",
            href: path + "Pages/HTMLpages/browse.html",
            page: "browse.html"
        },
        {
            text: "AI Predictor",
            href: path + "Pages/HTMLpages/predictor.html",
            page: "predictor.html"
        }
    ];

   
    navLinks.forEach(function (item) {

        const link = document.createElement("a");

        link.textContent = item.text;
        link.href = item.href;

        
        if (currentPage.toLowerCase() === item.page.toLowerCase()) {

            link.classList.add("active-link");

            link.setAttribute("aria-current", "page");
        }

        nav.appendChild(link);

    });

   
    if (header) {

        header.appendChild(logo);
        header.appendChild(menuButton);
        header.appendChild(nav);

    }

    
    menuButton.addEventListener("click", function () {

        nav.classList.toggle("show-menu");

        const isOpen = nav.classList.contains("show-menu");

        menuButton.setAttribute("aria-expanded", isOpen);

        if (isOpen) {

            menuButton.textContent = "✕";
            menuButton.setAttribute("aria-label", "Close navigation menu");

        } else {

            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Open navigation menu");

        }

    });

    
    nav.addEventListener("click", function (event) {

        if (event.target.tagName === "A") {

            nav.classList.remove("show-menu");

            menuButton.textContent = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        }

    });

   
    if (footer) {

        const footerLogo = document.createElement("a");

        footerLogo.className = "footer-logo";
        footerLogo.textContent = "EV Hub";
        footerLogo.href = path + "Pages/HTMLpages/HTMLPage2.html";

       
        const footerNav = document.createElement("nav");

        footerNav.className = "footer-links";
        footerNav.setAttribute("aria-label", "Footer navigation");

        const footerLinks = [
            {
                text: "Home",
                href: path + "Pages/HTMLpages/HTMLPage2.html"
            },
            {
                text: "Browse EVs",
                href: path + "Pages/HTMLpages/browse.html"
            },
            {
                text: "AI Predictor",
                href: path + "Pages/HTMLpages/predictor.html"
            }
        ];

        footerLinks.forEach(function (item) {

            const link = document.createElement("a");

            link.textContent = item.text;
            link.href = item.href;

            footerNav.appendChild(link);

        });

        
        const copyright = document.createElement("p");

        copyright.className = "copyright";

        copyright.textContent =
            "© 2026 EV Hub. All rights reserved.";

        // Add footer elements
        footer.appendChild(footerLogo);
        footer.appendChild(footerNav);
        footer.appendChild(copyright);

    }

});
