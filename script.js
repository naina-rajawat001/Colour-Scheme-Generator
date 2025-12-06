let schemeSelector = document.querySelector("select");
let colorSelector = document.getElementById("color-picker")
let getBtn = document.getElementById("get-scheme")
let color = document.getElementsByClassName("color")
let colorsName = document.getElementsByClassName("img-color-name")
let colorInstruction = document.getElementById("color-instruction")
let SchemeInstruction = document.getElementById("scheme-instruction")
let btnInstruction = document.getElementById("btn-instruction")
let section = document.getElementById("header")
let intial = false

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



function instruction() {
    if (intial == false) {
        setTimeout(()=> {
            colorInstruction.style.display = "inline";
        }, 2000)
        section.addEventListener("click", (e) => {
            if (e.target.id == "color-picker") {
                colorInstruction.style.display = "none";
                setTimeout(()=> {
                    SchemeInstruction.style.display = "inline"
                }, 2000)
                section.addEventListener("click", (e) => {
                    if (e.target.id == "scheme-selector") {
                        SchemeInstruction.style.display = "none";
                        setTimeout(()=> {
                            btnInstruction.style.display = "inline"
                        }, 2000)
                        section.addEventListener("click", (e) => {
                            if (e.target.id == "get-scheme") {
                                btnInstruction.style.display = "none";
                            }
                        })
                    }
                })
            }
        })

        

    }
    
    intial = true
 
}


    let copy = ""
    function copyToClipBoard(e) {
        if (colorsName.includes(e.target)) {
            console.log(e.target)
        }
    }

instruction()
getColorImg()
getBtn.addEventListener("click", () => getColorImg())


// for (let i=0; i < instructionsArray.length; i++) {
//         console.log(instructionsArray[i])
//         setTimeout(()=> {
//             instructionsArray[i].style.display = "inline";
//         }, 1000)
//         section.addEventListener("click", (e) => {
//             console.log(e.target)
//             if (e.target.id == mainEle[i].id) {
//                 console.log("i'm in if")
//                 setTimeout(() => {
//                     instructionsArray[i].style.display = "none";
//                 }, 1000)
//             }
//         })
//     }