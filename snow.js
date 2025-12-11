
const cantidad = 20;

function crearCopo() {
    const copo = document.createElement("div");
    copo.classList.add("snowflake");


    copo.style.left = Math.random() * window.innerWidth + "px";


    const tamaño = Math.random() * 10 + 5; 
    copo.style.width = tamaño + "px";
    copo.style.height = tamaño + "px";


    const duracion = Math.random() * 5 + 5;
    copo.style.animationDuration = duracion + "s";


    copo.style.opacity = Math.random();

    document.body.appendChild(copo);


    setTimeout(() => {
        copo.remove();
    }, duracion * 1000);
}

setInterval(crearCopo, 200);
