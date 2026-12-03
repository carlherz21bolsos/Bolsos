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
    nombre: "Tote Tressé",
    categoria: "Tote_bag",
    precio: "$ 320.000",
    imagenes: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624687943971-e86af76d57de?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=900&q=80&auto=format&fit=crop",
    ],
    etiqueta: "Nuevo",
  },
  {
    nombre: "Bandolera Caramel",
    categoria: "Bandolera",
    precio: "$ 240.000",
    imagenes: [
      "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Rouge de Mano",
    categoria: "De mano",
    precio: "$ 290.000",
    imagenes: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1682745230951-8a5aa9a474a0?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=900&q=80&auto=format&fit=crop",
    ],
    etiqueta: "Top ventas",
  },
  {
    nombre: "Mini Bordeaux",
    categoria: "Mini",
    precio: "$ 190.000",
    imagenes: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Blanc Classique",
    categoria: "De mano",
    precio: "$ 310.000",
    imagenes: [
      "https://images.unsplash.com/photo-1682745230951-8a5aa9a474a0?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Bandolera Azur",
    categoria: "Bandolera",
    precio: "$ 250.000",
    imagenes: [
      "https://images.unsplash.com/photo-1575202332411-b01fe9ace7a8?w=900&q=80&auto=format&fit=crop",
    ],
    etiqueta: "Nuevo",
  },
  {
    nombre: "Tote Cognac",
    categoria: "Tote",
    precio: "$ 280.000",
    imagenes: [
      "https://images.unsplash.com/photo-1624687943971-e86af76d57de?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Clutch Nuit",
    categoria: "Clutch",
    precio: "$ 170.000",
    imagenes: [
      "https://images.unsplash.com/photo-1758542988969-39a10168b2ce?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Émeraude",
    categoria: "De mano",
    precio: "$ 300.000",
    imagenes: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Mini Sable",
    categoria: "Mini",
    precio: "$ 185.000",
    imagenes: [
      "https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Satchel Gris Perla",
    categoria: "Bandolera",
    precio: "$ 270.000",
    imagenes: [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=900&q=80&auto=format&fit=crop",
    ],
  },
  {
    nombre: "Bowling Noir",
    categoria: "De mano",
    precio: "$ 295.000",
    imagenes: [
      "https://images.unsplash.com/photo-1705909237050-7a7625b47fac?w=900&q=80&auto=format&fit=crop",
    ],
    agotado: true,
  },
];
