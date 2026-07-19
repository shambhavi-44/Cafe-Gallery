const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const caption = document.querySelector(".caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// Open Lightbox
galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        currentIndex = index;
        showImage(currentIndex);

    });

});

function showImage(index){

    const img = galleryItems[index].querySelector("img");
    const title = galleryItems[index].querySelector("h3");

    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    caption.textContent = title.textContent;

}

// Close
closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// Next
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= galleryItems.length){
        currentIndex = 0;
    }

    showImage(currentIndex);

});

// Previous
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = galleryItems.length - 1;
    }

    showImage(currentIndex);

});

// Close when clicking outside image
lightbox.addEventListener("click", (e)=>{

    if(e.target === lightbox){
        lightbox.style.display = "none";
    }

});

// Keyboard controls
document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            nextBtn.click();
        }

        if(e.key === "ArrowLeft"){
            prevBtn.click();
        }

        if(e.key === "Escape"){
            lightbox.style.display = "none";
        }

    }

});