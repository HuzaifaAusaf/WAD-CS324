
document.addEventListener("DOMContentLoaded", function () {

    function loadImages() {

        
        const images = document.querySelectorAll("img[data-src]");

    
        images.forEach(function (image) {

            const position = image.offsetTop - window.scrollY;

           
            if (position < window.innerHeight &&
                position + image.offsetHeight > 0) {

                
                image.src = image.dataset.src;

               
                image.removeAttribute("data-src");

            }

        });

    }

    
    window.loadImages = loadImages;

   
    loadImages();

    
    window.addEventListener("scroll", loadImages);

   
    window.addEventListener("resize", loadImages);

});
