const header = document.getElementById("header")
const title = document.getElementById("title")
const excerpt = document.getElementById("excerpt")
const profile_img = document.getElementById("profile_img")
const info = document.getElementById("name")
const date = document.getElementById("date")

const animated_bgs = document.querySelectorAll(".animated-bg")
const animated_bgs_texts = document.querySelectorAll(".animated-bg-text")


setTimeout(getData, 2500)


function getData() {
    header.innerHTML = `<img src="laptop-png3.webp" alt=""></img>`

    title.innerHTML = `Lorem ipsum dolor sit amet.s`
    excerpt.innerHTML = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, molestiae.`
    profile_img.innerHTML = `<img src="https://randomuser.me/api/portraits/men/45.jpg" alt="">`
    info.innerHTML = `John Doe`
    date.innerHTML = `oct.08.2026`


    animated_bgs.forEach(bg => bg.classList.remove("animated-bg"))
    animated_bgs_texts.forEach(bg => bg.classList.remove("animated-bg-text"))
} 