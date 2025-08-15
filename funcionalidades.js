 const galeria = [
            {
                src: "img1.jpg",
                title: "Tierra vista desde el espacio",
                description: "Imagen sacada por la NASA de nuestro planeta Tierra."
            },
            {
                src: "img2.jpg",
                title: "Sala de servidores y computadoras",
                description: "Esta imagen muestra una sala de servidores moderna con múltiples racks."
            },
            {
                src: "img3.jpg",
                title: "Robótica avanzada",
                description: "Un robot realizando tareas industriales de alta precisión."
            }
        ];

        let currentIndex = 0;

        function cambioImagenes() {
            const image = document.getElementById("mainImage");
            const title = document.getElementById("imageTitle");
            const description = document.getElementById("imageDescription");

            image.src = galeria[currentIndex].src;
            image.alt = galeria[currentIndex].title;
            title.textContent = galeria[currentIndex].title;
            description.textContent = galeria[currentIndex].description;
        }

        function imagenSiguiente() {
            currentIndex = (currentIndex + 1 + galeria.length) % galeria.length;
            cambioImagenes();
        }

        function imagenAnterior() {
            currentIndex = (currentIndex - 1 + galeria.length) % galeria.length;
            cambioImagenes();
        }

        // Inicializa la galería
        cambioImagenes();