let img=document.querySelector('img')
let parentImg=document.querySelector('.img')
let input=document.querySelectorAll("input")
let parent=document.getElementById("inputs")
let reset=document.getElementById("reset")
let form=document.getElementById("form")
let downloads=document.getElementById("Download")
let logo=document.getElementById("logo")
let choseImage=document.getElementById("file")

let filters = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    opacity: 100
};

parent.addEventListener("input", (e) => {
    if (e.target.tagName === "INPUT") { 
        filters[e.target.id]=e.target.value
     
        img.style.filter=`
            brightness(${filters.brightness}%)
            contrast(${filters.contrast}%)
            saturate(${filters.saturation}%)
            blur(${filters.blur}px)

        `

     
        img.style.opacity = filters.opacity / 100;
    }
});
choseImage.addEventListener("change", (e) => {
    const userImg = e.target.files[0];
    const realImage = URL.createObjectURL(userImg);

    const jsImage = new Image();
    jsImage.src = realImage;

    parentImg.innerHTML = "";
    parentImg.appendChild(jsImage);

    img = jsImage;

    logo.style.display = "none"; 
});
reset.addEventListener("click", () => {
    form.reset();

    parentImg.innerHTML = ""; 
    img = null;

    logo.style.display = "block"; 
    logo.style.opacity = 1;

    filters = {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0,
        opacity: 100
    };
});
downloads.addEventListener("click", () => {
    if (!img) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    ctx.filter = `
        brightness(${filters.brightness}%)
        contrast(${filters.contrast}%)
        saturate(${filters.saturation}%)
        blur(${filters.blur}px)
        opacity(${filters.opacity}%)
    `;

    ctx.drawImage(img, 0, 0);

    const a = document.createElement("a");
    a.download = "edited-image.png";
    a.href = canvas.toDataURL("image/png");

    a.click();
});