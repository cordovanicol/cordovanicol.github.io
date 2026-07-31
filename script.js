```javascript
/* -------------------------
   MÚSICA
------------------------- */
const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");

function controlarMusica() {

    if (musica.paused) {

        musica.play()
            .then(() => {
                botonMusica.innerHTML = "🔇 Pausar música";
            })
            .catch(error => {
                console.log("Error:", error);
                alert("No se pudo reproducir la música.");
            });

    } else {

        musica.pause();

        botonMusica.innerHTML = "🎵 Activar música";
    }
}


/* -------------------------
   COMENZAR HISTORIA
------------------------- */

function comenzarHistoria() {

    document.querySelector(".mensaje").scrollIntoView({
        behavior: "smooth"
    });

}


/* -------------------------
   ABRIR REGALO
------------------------- */

function abrirRegalo() {

    const mensaje =
    document.getElementById("mensajeFinal");

    mensaje.classList.add("activo");

    crearCorazones();

    mensaje.scrollIntoView({
        behavior: "smooth"
    });

}


/* -------------------------
   CORAZONES
------------------------- */

function crearCorazones() {

    const contenedor =
    document.getElementById("corazones");

    for (let i = 0; i < 30; i++) {

        const corazon =
        document.createElement("div");

        corazon.classList.add("corazon");

        corazon.innerHTML =
        Math.random() > 0.5
        ? "❤️"
        : "💕";

        corazon.style.left =
        Math.random() * 100 + "%";

        corazon.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

        corazon.style.fontSize =
        (Math.random() * 20 + 15) + "px";

        contenedor.appendChild(corazon);


        setTimeout(() => {

            corazon.remove();

        }, 7000);

    }

}


/* -------------------------
   CORAZONES AUTOMÁTICOS
------------------------- */

setInterval(() => {

    if (Math.random() > 0.6) {

        const contenedor =
        document.getElementById("corazones");

        const corazon =
        document.createElement("div");

        corazon.classList.add("corazon");

        corazon.innerHTML = "♡";

        corazon.style.left =
        Math.random() * 100 + "%";

        contenedor.appendChild(corazon);

        setTimeout(() => {

            corazon.remove();

        }, 6000);

    }

}, 1500);
```


