
const burgerBtn = document.getElementById('btn'); 

burgerBtn.addEventListener("click", clickBtn)

function clickBtn(){
    //console.log("cheeseburger")
    let num = 56949016428
    let message = "cheeseburger"
    let mensajeCodificado = encodeURIComponent(message)
    let url = "https://wa.me/" + num + "?text=" + mensajeCodificado;
    window.open(url)
}
