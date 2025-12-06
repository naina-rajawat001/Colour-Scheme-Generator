let schemeSelector = document.querySelector("select");
let colorSelector = document.getElementById("color-picker")
let getBtn = document.getElementById("get-scheme")
let color = document.getElementsByClassName("color")
let colorsName = document.getElementsByClassName("img-color-name")



let selectedScheme = () => schemeSelector.value;
let seedColor = () => colorSelector.value;

let url = () => `https://www.thecolorapi.com/scheme?hex=${seedColor().slice(1)}&mode=${selectedScheme()}&count=6`;


let getColorImg = () => {
    fetch(url())
    .then(res => res.json())
    .then(data => {
        let colors =  data.colors
        for (let i=0; i < colors.length; i++) {
            color[i].setAttribute("src", `${colors[i].image.bare}`)
            colorsName[i].innerText = `${colors[i].name.closest_named_hex}`
        }
    })
}


getColorImg()
getBtn.addEventListener("click", () => getColorImg())

