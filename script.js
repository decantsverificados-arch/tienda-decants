
"use strict";

/* =================================
   CONFIGURACIÓN DE TADESHOP
================================= */

// NÚMEROS DE WHATSAPP
const TELEFONO_GENERAL = "527221810317";
const TELEFONO_ODYSSEY_AQUA = "527225553562";

// PRECIOS
const PRECIO_ORIGINAL = 130;
const DESCUENTO = 30;

const PRECIO_FINAL = Math.round(
  PRECIO_ORIGINAL * (1 - DESCUENTO / 130)
);

/* =================================
   COLECCIÓN DE PERFUMES

   CAMBIA MANUALMENTE LAS CANTIDADES
   0 = AGOTADO
================================= */

const perfumes = [

  {
    marca: "Armaf",
    nombre: "Odyssey Homme Eau de Parfum",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlTmOIfjTdSMgvbbhQQBO4nzAKXx_YHSgtUpPmUaKsLAkvSLyZgQWXuHc&s=10",
    disponibles: 15
  },

  {
    marca: "Rasasi",
    nombre: "Hawas Tropical",
    imagen: "https://fragarabic.com/cdn/shop/files/hawas-tropical-rasasi-06-creativa.webp?v=1793400050&width=2048",
    disponibles: 0
  },

  {
    marca: "Afnan",
    nombre: "9PM",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW3RZnfciMy4bUoJthXlBzZ0oXdEFSHDfkuP6bTSr-yJy1yB1ZXQWKamki&s=10",
    disponibles: 0
  },

  {
    marca: "Armaf",
    nombre: "Odyssey Aqua",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0AV_PPaiyCGoYGRToqDeoFBqGFvFLsdWEIT3zrDNtoK7x2DtRdDT3hAxt&s=10",
    disponibles: 17
  },

  {
    marca: "Le Male",
    nombre: "Jean Paul Gaultier Le Male Elixir",
    imagen: "https://www.perfumecenter.com.mx/cdn/shop/files/8435415102353_4.jpg?v=1792565081",
    disponibles: 14,
    precioEspecial: 135
  },

  {
    marca: "Armaf",
    nombre: "Armaf Club de Nuit Intense Man",
    imagen: "https://azaharlenceria.com/files/product_images/2026/07/20/CDN%20INTENSE-1.png",
    disponibles: 0
  },

  {
    marca: "Lattafa",
    nombre: "Lattafa Rave Pink Women",
    imagen: "https://static2.sabinacdn.com/154414/lattafa-rave-now-for-women-eau-de-parfum.jpg",
    disponibles: 15
  },

  {
    marca: "Rasasi",
    nombre: "hawas malibu",
    imagen: "https://m.media-amazon.com/images/I/717l45UEDqL.jpg",
    disponibles: 15
  }

];

/* =================================
   ENLACES DE WHATSAPP
================================= */

function crearEnlace(nombrePerfume) {

  // Odyssey Aqua utiliza un número diferente
  const telefono = nombrePerfume === "Odyssey Aqua"
    ? TELEFONO_ODYSSEY_AQUA
    : TELEFONO_GENERAL;

  const mensaje =
    `Hola, me interesa el perfume ${nombrePerfume} ` +
    `en presentación de 5 ml con el descuento del ${DESCUENTO}%. ` +
    `¿Podría darme información para realizar mi pedido?`;

  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

}

/* =================================
   CREAR TARJETA DE PRODUCTO
================================= */

function crearTarjeta(perfume) {

  const tarjeta = document.createElement("article");
  tarjeta.className = "product";

  const foto = document.createElement("div");
  foto.className = "photo";

  const imagen = document.createElement("img");

  imagen.src = perfume.imagen;
  imagen.alt = `${perfume.marca} ${perfume.nombre}`;
  imagen.loading = "lazy";

  foto.appendChild(imagen);

  const etiqueta = document.createElement("span");

  etiqueta.className = "product-discount";
  etiqueta.textContent = `-${DESCUENTO}%`;

  foto.appendChild(etiqueta);

  const info = document.createElement("div");
  info.className = "info";

  const marca = document.createElement("div");

  marca.className = "brand";
  marca.textContent = perfume.marca;

  const nombre = document.createElement("h3");

  nombre.textContent = perfume.nombre;

  const stock = document.createElement("p");

  stock.className = "stock";

  const sizes = document.createElement("div");
  sizes.className = "sizes";

  const size = document.createElement("div");
  size.className = "size";

  const presentacion = document.createElement("span");

  presentacion.textContent = "PRESENTACIÓN DE 5 ML";

  const precioAnterior = document.createElement("span");

  precioAnterior.className = "price-old";
  precioAnterior.textContent = `$${PRECIO_ORIGINAL} MXN`;

  const precioFinal = document.createElement("span");

  precioFinal.className = "price";

  // PRECIO ESPECIAL PARA JEAN PAUL GAULTIER
  const precioProducto = perfume.precioEspecial ?? PRECIO_FINAL;

  precioFinal.textContent = `$${precioProducto} MXN`;

  const nota = document.createElement("span");

  nota.className = "price-note";

  nota.textContent = `PRECIO CON ${DESCUENTO}% DE DESCUENTO`;

  // No mostrar un precio anterior engañoso para el precio especial
  if (perfume.precioEspecial) {
    size.append(
      presentacion,
      precioFinal,
      nota
    );
  } else {
    size.append(
      presentacion,
      precioAnterior,
      precioFinal,
      nota
    );
  }

  const compra = document.createElement("a");

  compra.className = "buy";
  compra.textContent = "WHATSAPP · COMPRAR";

  sizes.append(size, compra);

  info.append(
    marca,
    nombre,
    stock,
    sizes
  );

  tarjeta.append(foto, info);

  /* =================================
     CONTROL DE DISPONIBILIDAD
  ================================= */

  if (perfume.disponibles > 0) {

    stock.textContent = `Disponibles: ${perfume.disponibles}`;
    stock.classList.add("disponible");

    compra.href = crearEnlace(perfume.nombre);
    compra.target = "_blank";
    compra.rel = "noopener noreferrer";

    compra.setAttribute(
      "aria-label",
      `Comprar ${perfume.nombre} por WhatsApp`
    );

  } else {

    stock.textContent = "Agotado";
    stock.classList.add("agotado");

    compra.textContent = "PRODUCTO AGOTADO";
    compra.classList.add("deshabilitado");

    compra.setAttribute("aria-disabled", "true");
    compra.removeAttribute("href");

  }

  return tarjeta;

}

/* =================================
   MOSTRAR COLECCIÓN
================================= */

const productos = document.getElementById("productos");

if (productos) {

  perfumes.forEach((perfume) => {

    const tarjeta = crearTarjeta(perfume);

    productos.appendChild(tarjeta);

  });

}

/* =================================
   BOTÓN GENERAL DE CONTACTO
================================= */

const contacto = document.getElementById("contactoWhats");

if (contacto) {

  contacto.href = crearEnlace(
    "la colección completa TADESHOP"
  );

  contacto.target = "_blank";
  contacto.rel = "noopener noreferrer";

}
