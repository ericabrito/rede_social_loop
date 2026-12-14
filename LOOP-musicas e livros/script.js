const video = document.getElementById("videoIntro");
const intro = document.getElementById("intro");
const login = document.querySelector(".banner");

function mostrarLogin() {
    intro.style.display = "none";
    login.style.display = "block";
}

// quando o vídeo acabar
video.addEventListener("ended", mostrarLogin);

// se o vídeo não puder tocar, vai direto ao login (evita tela preta)
video.play().catch(mostrarLogin);
