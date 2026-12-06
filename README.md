# KATTO & CO: tienda de bolsos

Página web estática y sencilla. Muestra un catálogo y cada producto tiene un botón que abre WhatsApp. No necesita instalar nada, no tiene base de datos y funciona gratis en Vercel.

---

## Lo único que vas a editar

| Archivo | Para qué sirve |
|---|---|
| `configuracion.js` | Tu número de WhatsApp, los mensajes automáticos, Instagram y las imágenes de portada |
| `productos.js` | El catálogo: agregar, quitar o cambiar bolsos |
| `imagenes/` | La carpeta donde pones tus fotos |

Los demás archivos (`index.html` y la carpeta `assets/`) no hace falta tocarlos.

---

## 1. Poner tu WhatsApp

Abre `configuracion.js` y cambia:

```js
whatsapp: "573001234567",
```

Escribe tu número con el código de país, sin `+`, sin espacios y sin guiones.

---

## 2. Agregar un bolso nuevo

1. Copia tus fotos a la carpeta `imagenes/`, por ejemplo `imagenes/tote-negro-1.jpg` y `imagenes/tote-negro-2.jpg`.
2. Abre `productos.js`, copia uno de los bloques y pégalo dentro de la lista:

```js
  {
    nombre: "Tote Negro",
    categoria: "Tote",
    precio: "$ 280.000",
    imagenes: [
      "imagenes/tote-negro-1.jpg",
      "imagenes/tote-negro-2.jpg",
      "imagenes/tote-negro-3.jpg",
    ],
    etiqueta: "Nuevo",      // opcional
  },
```

Listo. El bolso aparece en el catálogo. Su botón "Consultar" abre WhatsApp con el mensaje
*"Hola, me interesa el bolso Tote Negro ($ 280.000). ¿Está disponible?"*

**Carrusel de fotos:** si pones 2 o más fotos en `imagenes`, aparecen solas las flechas, el contador (`1 / 3`) y las barritas. Se pasa de foto con las flechas o deslizando con el dedo en el celular. Al hacer clic en una foto se abre en pantalla completa, con flechas, miniaturas y teclado (← → y Esc para cerrar). Con una sola foto se ve fija. La primera de la lista es la que se ve al cargar.

**Campos opcionales**
- `etiqueta: "Top ventas"`: muestra una cinta pequeña sobre la foto.
- `agotado: true`: marca el bolso como agotado. El botón cambia a "Avisarme".

**Categorías:** los filtros del catálogo se crean solos. Si escribes `categoria: "Mochila"`, aparece un filtro "Mochila" automáticamente.

**Quitar un bolso:** borra su bloque `{ ... },` completo.

**Cambiar el orden:** los bolsos aparecen en el mismo orden en que están en la lista.

---

## 3. Cambiar una imagen

1. Copia la nueva foto a `imagenes/`.
2. En `productos.js`, dentro de la lista `imagenes: [ ... ]` del bolso, cambia el link por `"imagenes/nombre-de-tu-foto.jpg"`. Para agregar más fotos, añade más líneas, cada una con su coma.

Para la portada o el fondo de contacto, cambia `imagenPortada` o `imagenContacto` en `configuracion.js`.

**Consejos para las fotos**
- Nombres sin espacios ni tildes: `bolso-rojo.jpg`, no `Bolso Rojo.JPG`.
- **Vercel distingue mayúsculas de minúsculas:** `Foto.jpg` y `foto.jpg` son archivos distintos.
- Fotos de producto en vertical (1000 × 1250 px), en `.jpg` o `.webp`, de menos de 300 KB. Puedes comprimirlas gratis en squoosh.app.

> Las fotos actuales son de [Unsplash](https://unsplash.com/license), libres para uso comercial. Son provisionales: reemplázalas por tus fotos reales.

---

## 4. Verla en tu computador

Haz doble clic en `index.html` y se abre en el navegador.

---

## 5. Publicar en Vercel (gratis) con GitHub

**Primera vez**
1. Crea un repositorio en GitHub y sube esta carpeta.
2. Entra a vercel.com, inicia sesión con GitHub y pulsa **Add New → Project**.
3. Elige el repositorio. En *Framework Preset* deja **Other**. No cambies nada más.
4. Pulsa **Deploy**. En unos segundos tendrás tu link `tu-proyecto.vercel.app`.

**Cada vez que cambies algo**
Edita los archivos y súbelos a GitHub (commit + push). Vercel actualiza la página sola en menos de un minuto.

Puedes editar `productos.js` directamente en la web de GitHub: abre el archivo, pulsa el lápiz ✏️, haz el cambio y pulsa **Commit changes**. Para subir fotos, entra en la carpeta `imagenes` y usa **Add file → Upload files**.
