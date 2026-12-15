/* =====================================================================
   CATÁLOGO DE PRODUCTOS
   ---------------------------------------------------------------------
   PARA AGREGAR UN BOLSO: copia un bloque { ... }, pégalo en la lista
   (con su coma al final) y cambia los datos.

   FOTOS (carrusel):
     1. Copia tus fotos a la carpeta "imagenes"
        (ej: imagenes/tote-negro-1.jpg, imagenes/tote-negro-2.jpg)
     2. Ponlas en la lista "imagenes", una por línea, con su coma:
          imagenes: [
            "imagenes/tote-negro-1.jpg",
            "imagenes/tote-negro-2.jpg",
          ],
     La primera es la que se ve al cargar la página. Con 2 o más fotos
     aparecen solas las flechas para pasar. Con 1 foto se ve fija.

   Campos:
     nombre    → nombre del bolso
     categoria → los filtros del catálogo se crean solos con esto
     precio    → escríbelo como quieras que se vea, ej: "$ 280.000"
     imagenes  → lista de fotos (recomendado: verticales, 1000x1250 px)
     etiqueta  → (opcional) cinta pequeña, ej: "Nuevo", "Top ventas"
     agotado   → (opcional) pon  agotado: true  para marcarlo sin stock

   NOTA: las fotos actuales son de ejemplo (Unsplash). En los primeros
   productos se repiten fotos de otros bolsos solo para mostrar el
   carrusel; cámbialas por las fotos reales de cada bolso.
   ===================================================================== */

const PRODUCTOS = [
  {
    nombre: "Energy L",
    categoria: "Bolso",
    precio: "$ 155.000",
    imagenes: [
      "imagenes/Energy4.jpeg",
      "imagenes/EnergyL.jpeg",
      "imagenes/Energy2.jpeg",
      "imagenes/Energy3.jpeg",
    ],
  },

 {
    nombre: "Energy M",
    categoria: "Bolso",
    precio: "$ 140.000",
    imagenes: [
      "imagenes/EnergyL.jpeg",
     
    ],
  },
{
    nombre: "Plegable L",
    categoria: "Bolso",
    precio: "$ 135.000",
    imagenes: [
      "imagenes/PlegableL.jpeg",
      "imagenes/PlegableL2.jpeg",
      
    ],
  },
{
    nombre: "Plegable M",
    categoria: "Bolso",
    precio: "$ 125.000",
    imagenes: [
      "imagenes/PlegableM.jpeg",
      "imagenes/PlegableM2.jpeg",
     
    ],
  },

{
    nombre: "Plegable S",
    categoria: "Bolso",
    precio: "$ 115.000",
    imagenes: [
      "imagenes/PlegableS.jpeg",
      "imagenes/PlegableS2.jpeg",
    
    ],
  },

{
    nombre: "Mini Única",
    categoria: "Mini",
    precio: "$ 130.000",
    imagenes: [
      "imagenes/mini.jpeg",
      "imagenes/Mini2.jpeg",
      "imagenes/miniunicolor.jpeg",
      "imagenes/MiniDimensiones.jpeg",
    ],
  },
{
    nombre: "Morral Único",
    categoria: "Morral",
    precio: "$ 140.000",
    imagenes: [
      "imagenes/Morral.jpeg",
      "imagenes/Morral2.jpeg",
     
    ],
  },
{
    nombre: "Club L",
    categoria: "Bolso",
    precio: "$ 145.000",
    imagenes: [
      "imagenes/ClubL.jpeg",
       "imagenes/ClubL2.jpeg",
     
    ],
  },

 /*
  {
    nombre: "Club M",
    categoria: "Bolso",
    precio: "$ 135.000",
    imagenes: [
      "imagenes/ClubM.jpeg",
      "imagenes/ClubM2.jpeg",
      
    ],
  },
  

{
    nombre: "Club S",
    categoria: "Bolso",
    precio: "$ 125.000",
    imagenes: [
      "imagenes/ClubS.jpeg",
      
    ],
  },
  */
];
