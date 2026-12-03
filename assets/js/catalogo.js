/* =====================================================================
   LA CACHANILLA · DATOS DEL NEGOCIO, MENÚ, NOTICIAS, EVENTOS Y CURSOS
   Actualizado el 24 de noviembre de 2026 (menú del sábado 28).
   Para cambiarlo usa el Panel (menú, noticias, Instagram) o Administración (cursos).
   ===================================================================== */
window.CACHANILLA = {
  "negocio": {
    "nombre": "La Cachanilla",
    "lema": "Panadería mexicana · hecha a mano en Puerto Rico",
    "whatsapp": "19393510339",
    "instagram": "lacachanilla.mxdulce",
    "instagramFeed": "",
    "correo": "",
    "zona": "Río Piedras, San Juan, Puerto Rico",
    "reels": [],
    "videoLocal": "assets/video/cachanilla.mp4",
    "eventos": [
      {
        "fecha": "Sáb 5 dic",
        "lugar": "Cocina del Ángel · 1109 Calle César González",
        "nota": "12:00 p.m. a 5:00 p.m. · Río Piedras, San Juan, PR 00925"
      },
      {
        "fecha": "Sáb 19 dic",
        "lugar": "Verbena Navideña · Río Piedras",
        "nota": "Plaza de la Convalecencia"
      }
    ],
    "ubicacion": {
      "nombre": "Cocina del Ángel",
      "direccion": "1109 Calle César González",
      "ciudad": "Urb. Santa Rita, Río Piedras, San Juan, PR 00925",
      "horario": "Sábados de 12:00 p.m. a 5:00 p.m.",
      "mapa": "https://www.google.com/maps/search/?api=1&query=1109%20Calle%20C%C3%A9sar%20Gonz%C3%A1lez%2C%20San%20Juan%2C%20PR%2000925",
      "waze": "https://waze.com/ul?q=1109%20Calle%20C%C3%A9sar%20Gonz%C3%A1lez%2C%20San%20Juan%2C%20PR%2000925&navigate=yes",
      "embed": "https://maps.google.com/maps?q=1109%20Calle%20C%C3%A9sar%20Gonz%C3%A1lez%2C%20San%20Juan%2C%20PR%2000925&z=17&output=embed",
      "referencia": ""
    },
    "pagos": {
      "athmovil": "939-254-0736",
      "paypal": "",
      "venmo": "",
      "stripe": "",
      "tarjetaEnPersona": true,
      "efectivo": true,
      "ivu": 11.5
    },
    "chat": {
      "preguntas": [
        {
          "id": "q1",
          "pregunta": "¿Venden a negocios o al por mayor?",
          "claves": "mayor, mayoreo, negocio, comercio, colmado, cafeteria, cafe, reventa, factura, empresa",
          "r": "Sí. Vendemos a comercios (cafeterías, colmados, oficinas) con pedido semanal, factura y recibo. Escríbele a Karen por WhatsApp al 939-351-0339 para darte precios de comercio.",
          "activa": true
        },
        {
          "id": "q2",
          "pregunta": "¿Hacen entregas a domicilio?",
          "claves": "entrega, entregan, delivery, domicilio, envio, llevan, uber",
          "r": "[Escribe aquí si hacen entregas, a qué zonas y cuánto cuesta. Esta respuesta no se muestra hasta que la actives.]",
          "activa": false
        },
        {
          "id": "q3",
          "pregunta": "¿Hacen pedidos especiales para fiestas o eventos?",
          "claves": "fiesta, evento, cumpleanos, boda, bautizo, catering, especial, docena, cantidad",
          "r": "[Escribe aquí si aceptan pedidos grandes para eventos y con cuántos días de anticipación. Esta respuesta no se muestra hasta que la actives.]",
          "activa": false
        }
      ]
    }
  },
  "actualizado": "2026-12-02T23:30:00",
  "semana": "Menú del sábado 28 de noviembre",
  "pedidosNota": "Aparta tu pan para el sábado 28 de noviembre. Te confirmamos por WhatsApp. Los tamales y el pan de muerto son de cantidad limitada.",
  "diasPedido": [
    {
      "fecha": "2026-12-05",
      "etiqueta": "Sábado 5 de diciembre · 12 a 5 p.m. · Cocina del Ángel, 1109 Calle César González, Río Piedras"
    }
  ],
  "cursos": [],
  "noticias": [
    {
      "fecha": "2026-12-02",
      "titulo": "Especial navideño este sábado 5: buñuelos enmielados y café de la olla",
      "texto": "Este sábado 5 de diciembre, de 12:00 p.m. a 5:00 p.m., te esperamos en la Cocina del Ángel (1109 Calle César González, Río Piedras, San Juan, PR 00925). Llega el especial navideño: buñuelos enmielados con piloncillo y café de la olla de 12 oz a $5. Además: conchas, empanadas de cajeta, queso/piloncillo y queso/guayaba, piernitas, bigotes de cajeta, pelones y mantecadas de chocolate, polvorones tricolor y más.",
      "img": "assets/img/productos/bunuelos.jpg",
      "enlace": "pedidos.html",
      "boton": "Encarga tu pedido"
    },
    {
      "fecha": "2026-12-02",
      "titulo": "Menú del sábado 5 de diciembre",
      "texto": "Este es el pan que tendremos el sábado 5 de diciembre en la Cocina del Ángel. Encárgalo por adelantado para asegurar tu pedido.",
      "img": "assets/img/menu-5dic.jpg",
      "enlace": "menu.html",
      "boton": "Ver el menú"
    }
  ],
  "productos": [
    {
      "id": "p3",
      "nombre": "Bisquet integral de mantequilla",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/bisquet.jpg",
      "desc": "Esponjoso, dorado y con mucha mantequilla."
    },
    {
      "id": "p12",
      "nombre": "Cubiletes de queso",
      "precio": 3,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/cubilete.jpg",
      "desc": "Cubilete relleno de queso."
    },
    {
      "id": "e5",
      "nombre": "Empanadas",
      "precio": 4,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": true,
      "img": "assets/img/productos/empanadas.jpg",
      "desc": "Empanadas horneadas rellenas de cajeta, queso y piloncillo o queso y guayaba.",
      "opciones": [
        "Cajeta",
        "Queso y piloncillo",
        "Queso y guayaba"
      ]
    },
    {
      "id": "p9",
      "nombre": "Piedras con chocolate",
      "precio": 3,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/piedra.jpg",
      "desc": "Crujientes, con chocolate."
    },
    {
      "id": "p4",
      "nombre": "Telera",
      "precio": 2.5,
      "cat": "Pan salado",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/telera.jpg",
      "desc": "Pan salado tradicional, perfecto para tortas."
    },
    {
      "id": "p5",
      "nombre": "Mini telera queso y jalapeño",
      "precio": 2.5,
      "cat": "Pan salado",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/telera-jalapeno.jpg",
      "desc": "Mini telera rellena de queso con un toque de jalapeño."
    },
    {
      "id": "p1",
      "nombre": "Concha",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/concha.jpg",
      "desc": "El clásico: pan suave con su costra de azúcar en chocolate o vainilla.",
      "opciones": [
        "Chocolate",
        "Vainilla"
      ]
    },
    {
      "id": "e1",
      "nombre": "Elotitos de pan fino",
      "precio": 4,
      "cat": "Pan fino",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/elotito.jpg",
      "desc": "Pan fino en forma de elote, con canela."
    },
    {
      "id": "p16",
      "nombre": "Polvorones tricolor",
      "precio": 1.5,
      "cat": "Pan dulce",
      "disponible": true,
      "destacado": false,
      "img": "",
      "desc": "Galleta de polvorón en tres colores."
    },
    {
      "id": "p17",
      "destacado": false,
      "img": "",
      "desc": "Mantecada esponjosa de chocolate.",
      "nombre": "Mantecada de chocolate",
      "precio": 3,
      "cat": "Pan dulce",
      "disponible": true
    },
    {
      "id": "p18",
      "destacado": false,
      "img": "",
      "desc": "Pan de chocolate.",
      "nombre": "Pelones de chocolate",
      "precio": 4,
      "cat": "Pan dulce",
      "disponible": true
    },
    {
      "id": "p19",
      "destacado": false,
      "img": "",
      "desc": "Pan fino con cajeta.",
      "nombre": "Bigotes de cajeta",
      "precio": 4,
      "cat": "Pan fino",
      "disponible": true
    },
    {
      "id": "p20",
      "destacado": false,
      "img": "",
      "desc": "Pan fino relleno de piña, crema pastelera o cajeta.",
      "nombre": "Piernitas",
      "precio": 4,
      "cat": "Pan fino",
      "opciones": [
        "Piña",
        "Crema pastelera",
        "Cajeta"
      ],
      "disponible": true
    },
    {
      "id": "e10",
      "nombre": "Troncos de canela (pan fino)",
      "precio": 4,
      "cat": "Pan fino",
      "disponible": true,
      "destacado": false,
      "img": "assets/img/productos/troncos-canela.jpg",
      "desc": "Troncos de pan fino con canela."
    },
    {
      "id": "n1",
      "destacado": true,
      "img": "assets/img/productos/bunuelos.jpg",
      "desc": "Especial navideño: buñuelos crujientes bañados en miel de piloncillo.",
      "nombre": "Buñuelos enmielados (piloncillo)",
      "precio": 0,
      "cat": "Especial navideño",
      "disponible": false
    },
    {
      "id": "d4",
      "destacado": true,
      "img": "",
      "desc": "Café de la olla con canela y piloncillo. Especial navideño.",
      "nombre": "Café de la olla 12 oz",
      "precio": 5,
      "cat": "Bebidas",
      "disponible": true
    },
    {
      "id": "p2",
      "nombre": "Marranitos de piloncillo",
      "precio": 2.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/marranito.jpg",
      "desc": "Cochinitos de piloncillo y especias, suaves por dentro."
    },
    {
      "id": "p14",
      "nombre": "Cortadillo (pastel rosa)",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/cortadillo.jpg",
      "desc": "Cuadrito de pastel esponjoso con su cubierta rosa."
    },
    {
      "id": "e2",
      "nombre": "Cuernitos de canela (pan fino)",
      "precio": 4,
      "cat": "Pan fino",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/cuernito.jpg",
      "desc": "Cuernito de pan fino con canela, dorado y suave."
    },
    {
      "id": "e3",
      "nombre": "Pericos",
      "precio": 4,
      "cat": "Pan fino",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/pericos.jpg",
      "desc": "Pan fino relleno de crema pastelera o de piña.",
      "opciones": [
        "Crema pastelera",
        "Piña"
      ]
    },
    {
      "id": "e11",
      "nombre": "Panqué de plátano con nuez y chocolate",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": true,
      "img": "assets/img/productos/panque-platano.jpg",
      "desc": "Panqué húmedo de plátano con nuez y chocolate."
    },
    {
      "id": "e6",
      "nombre": "Niño envuelto (fresa y coco)",
      "precio": 4.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": true,
      "img": "assets/img/productos/nino-envuelto.jpg",
      "desc": "Rollo de pastel esponjoso relleno de fresa con coco."
    },
    {
      "id": "p13",
      "nombre": "Pan de muerto (cantidad limitada)",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/pan-muerto.jpg",
      "desc": "Tradición mexicana con azahar y azúcar."
    },
    {
      "id": "e8",
      "nombre": "Bolillo natural",
      "precio": 2.5,
      "cat": "Pan salado",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/bolillo.jpg",
      "desc": "El pan blanco clásico de México: crujiente por fuera y suave por dentro."
    },
    {
      "id": "e9",
      "nombre": "Bolillo mini queso y pepperoni",
      "precio": 2.5,
      "cat": "Pan salado",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/bolillo-pepperoni.jpg",
      "desc": "Mini bolillo relleno de queso y pepperoni."
    },
    {
      "id": "e12",
      "nombre": "Tamales de rajas con queso (cantidad limitada)",
      "precio": 4,
      "cat": "Tamales",
      "disponible": false,
      "destacado": true,
      "img": "assets/img/productos/tamales-rojos.jpg",
      "desc": "Tamal de masa roja relleno de rajas de chile con queso. ¡Cantidad limitada!"
    },
    {
      "id": "e13",
      "nombre": "Tamales de rajas con queso · 6 piezas",
      "precio": 21,
      "cat": "Tamales",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/tamales-rojos.jpg",
      "desc": "Media docena de tamales de rajas con queso. Cantidad limitada."
    },
    {
      "id": "e4",
      "nombre": "Roles de canela",
      "precio": 5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/roles-canela.jpg",
      "desc": "Rol suave de canela, perfecto con café o champurrado."
    },
    {
      "id": "p8",
      "nombre": "Budín de la casa",
      "precio": 5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/budin.jpg",
      "desc": "Nuestro budín de pan, receta de la casa."
    },
    {
      "id": "e7",
      "nombre": "Donas",
      "precio": 4,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/donas.jpg",
      "desc": "Donas esponjosas en tres estilos.",
      "opciones": [
        "Glaseado clásico",
        "Azucaradas",
        "Chocolate"
      ]
    },
    {
      "id": "d1",
      "nombre": "Champurrado de galleta 12 oz",
      "precio": 5,
      "cat": "Bebidas",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/champurrado.jpg",
      "desc": "Bebida caliente de masa y chocolate, con galleta."
    },
    {
      "id": "p6",
      "nombre": "Rebanada de mantequilla",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/rebanada.jpg",
      "desc": "Rebanada de pan con mantequilla y azúcar."
    },
    {
      "id": "p7",
      "nombre": "Picón nuez y pasas",
      "precio": 5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/picon.jpg",
      "desc": "Pan dulce con nuez y pasas."
    },
    {
      "id": "p10",
      "nombre": "Beso",
      "precio": 4,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/beso.jpg",
      "desc": "Dos mitades unidas con mermelada y cubiertas de dulce."
    },
    {
      "id": "p11",
      "nombre": "Calvo",
      "precio": 4,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/calvo.jpg",
      "desc": "Un clásico de la panadería mexicana."
    },
    {
      "id": "p15",
      "nombre": "Panqué chino",
      "precio": 3.5,
      "cat": "Pan dulce",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/panque-chino.jpg",
      "desc": "Panqué esponjoso en su capacillo."
    },
    {
      "id": "d2",
      "nombre": "Agua de jamaica 16 oz",
      "precio": 5,
      "cat": "Bebidas",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/jamaica.jpg",
      "desc": "Agua fresca de flor de jamaica."
    },
    {
      "id": "d3",
      "nombre": "Agua de jamaica 32 oz",
      "precio": 8,
      "cat": "Bebidas",
      "disponible": false,
      "destacado": false,
      "img": "assets/img/productos/jamaica.jpg",
      "desc": "Agua fresca de flor de jamaica, tamaño grande."
    }
  ]
};
