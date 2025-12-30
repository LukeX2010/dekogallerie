const gallery=document.getElementById("gallery");
const lightbox=document.getElementById("lightbox");
const lightboxImg=document.getElementById("lightboxImg");

images.forEach(img=>{
const image=document.createElement("img");
image.src=`img/${img}`;
image.loading="lazy";
image.onclick=()=>{lightbox.style.display="flex";lightboxImg.src=image.src};
gallery.appendChild(image);
});
lightbox.onclick=()=>lightbox.style.display="none";

    image.loading = "lazy";          // 🔥 Performance
    image.decoding = "async";        // 🔥 schnelleres Rendern
    image.fetchPriority = "low";     // 🔥 Browser lädt smarter