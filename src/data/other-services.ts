/**
 * Otros servicios (no informáticos). Usan la misma plantilla que los servicios,
 * pero no se mezclan con las páginas de zona "Informático en …".
 * Precios: jardinería (nov. 2026, algo por debajo de la media de Gijón/Oviedo) y
 * co-anfitrión (plan de nov. 2026, por debajo de Hosteam y beBalmy).
 */
import type { Service } from './services';

export const otherServices: Record<string, Service> = {
  jardineria: {
    path: '/jardineria-villaviciosa-gijon',
    icon: 'leaf',
    nav: 'Jardinería',
    card_title: 'Jardinería y desbroce de fincas',
    card_text: 'Corte de césped, poda de setos, desbroce de fincas y mantenimiento de jardines en Villaviciosa, Gijón y alrededores.',
    title: 'Jardinero en Villaviciosa y Gijón | Desbroce de fincas y mantenimiento de jardines',
    description: 'Jardinero en Villaviciosa, Gijón y alrededores: corte de césped, poda de setos, desbroce de fincas y mantenimiento mensual de jardines. Precios claros con IVA incluido.',
    h1: 'Jardinería y desbroce de fincas en Villaviciosa y Gijón',
    lead: 'Cortamos el césped, podamos los setos y desbrozamos tu finca, con maquinaria propia y precio cerrado antes de empezar. Visitas sueltas o mantenimiento mensual sin permanencia.',
    intro: [
      'En Asturias la hierba no da tregua: con la lluvia, un prado o un jardín se pone imposible en pocas semanas. Nos encargamos de que tu jardín, tu finca o la casa del pueblo estén siempre presentables, tanto si vives en ella como si solo vienes los fines de semana o la tienes alquilada.',
      'Trabajamos en Villaviciosa, Gijón y concejos cercanos como Colunga, Cabranes, Sariego, Nava y Siero. Llevamos nuestras propias herramientas (cortacésped, desbrozadora y cortasetos), así que solo tienes que decirnos qué necesitas y cuándo te viene bien.',
    ],
    features: [
      { icon: 'leaf', title: 'Corte de césped', text: 'Corte, perfilado de bordes y recogida de la hierba, en visitas sueltas o periódicas.' },
      { icon: 'scissors', title: 'Poda de setos y arbustos', text: 'Setos de laurel, aligustre o tuya, arbustos y árboles pequeños, con forma y altura a tu gusto.' },
      { icon: 'zap', title: 'Desbroce de fincas y parcelas', text: 'Hierba alta, zarzas y maleza en fincas, prados, solares y caminos. Ideal antes del verano o para vender una parcela.' },
      { icon: 'calendar', title: 'Mantenimiento mensual', text: 'Visitas fijas cada semana o cada quince días para que no tengas que preocuparte de nada. Sin permanencia.' },
      { icon: 'home', title: 'Segundas residencias y alquileres', text: 'Dejamos lista la finca antes de que llegues o entre huéspedes, y te mandamos fotos del resultado.' },
      { icon: 'sun', title: 'Limpieza y puesta a punto', text: 'Recogida de hojas, limpieza de caminos y patios, plantación y abonado ecológico para empezar la temporada.' },
    ],
    priceTitle: 'Precios de jardinería',
    priceNote: 'Precios finales con IVA incluido y herramientas incluidas. Desplazamiento incluido en Villaviciosa, Gijón y concejos cercanos. Te damos presupuesto cerrado antes de empezar.',
    prices: [
      { name: 'Hora de jardinería', price: '19 €/hora', note: 'Mínimo 2 horas por visita' },
      { name: 'Corte de césped (hasta 150 m²)', price: '35 €', note: 'Con perfilado de bordes y recogida' },
      { name: 'Poda de setos', price: 'desde 3 €/m', note: 'Por metro lineal, hasta 2 m de alto. Mínimo 40 €' },
      { name: 'Desbroce de hierba alta', price: 'desde 0,22 €/m²', note: 'Mínimo 60 €' },
      { name: 'Desbroce de zarzas y maleza', price: 'desde 0,80 €/m²', note: 'Según el terreno, con presupuesto previo' },
      { name: 'Mantenimiento Básico', price: '69 €/mes', note: '2 visitas al mes de unas 2 horas' },
      { name: 'Mantenimiento Completo', price: '129 €/mes', note: '1 visita a la semana de unas 2 horas' },
      { name: 'Retirada de restos vegetales', price: 'incluida', note: 'Un viaje pequeño por visita; viajes extra desde 20 €' },
    ],
    zones: ['Villaviciosa', 'Tazones', 'Rodiles y Selorio', 'Gijón', 'Colunga', 'Cabranes', 'Sariego', 'Nava', 'Siero'],
    areas: ['Villaviciosa', 'Gijón', 'Colunga', 'Cabranes', 'Sariego', 'Nava', 'Siero'],
    faqs: [
      { q: '¿Cuánto cuesta un jardinero en Villaviciosa o Gijón?', a: 'La hora de jardinería cuesta 19 € con IVA incluido, con un mínimo de 2 horas por visita y las herramientas incluidas. Un corte de césped de hasta 150 m² cuesta 35 € y el mantenimiento mensual empieza en 69 € al mes.' },
      { q: '¿Cuánto cuesta desbrozar una finca?', a: 'Desde 0,22 € por m² si es hierba alta y desde 0,80 € por m² si hay zarzas o maleza, con un mínimo de 60 €. Por ejemplo, una finca de 1.000 m² de hierba sale por unos 220 €. Si nos mandas fotos por WhatsApp te damos un precio cerrado.' },
      { q: '¿Hay permanencia en el mantenimiento mensual?', a: 'No. Puedes darte de baja cuando quieras avisando con 30 días. En invierno, cuando la hierba crece menos, podemos espaciar las visitas.' },
      { q: '¿Os lleváis los restos de la poda y el desbroce?', a: 'Sí. Un viaje pequeño de restos va incluido en cada visita. Si hay mucho volumen, como en un desbroce grande, te lo decimos en el presupuesto antes de empezar.' },
      { q: '¿Fumigáis o tratáis plagas?', a: 'No aplicamos productos fitosanitarios. Para plagas o enfermedades de las plantas que necesiten tratamiento químico, te recomendamos una empresa especializada. Sí hacemos abonado y tratamientos ecológicos sencillos.' },
      { q: '¿Podéis cuidar el jardín de mi casa de vacaciones o de mi alquiler?', a: 'Sí. Es uno de los trabajos que más hacemos: vamos aunque no estés, dejamos el jardín listo antes de que llegues o entre huéspedes y te mandamos fotos. Si alquilas por Airbnb, también podemos llevarte la gestión con nuestro servicio de co-anfitrión.' },
    ],
  },

  coanfitrion: {
    path: '/coanfitrion-airbnb',
    icon: 'key',
    nav: 'Co-anfitrión Airbnb',
    card_title: 'Co-anfitrión Airbnb',
    card_text: 'Gestionamos tu piso o casa turística en Villaviciosa, Tazones y Gijón: anuncio, huéspedes, precios, check-in y limpieza.',
    title: 'Co-anfitrión Airbnb en Villaviciosa y Gijón | Gestión de pisos turísticos desde el 8 %',
    description: 'Gestión de Airbnb y pisos turísticos en Villaviciosa, Tazones, Colunga y Gijón. Anuncio, huéspedes, precios, check-in en persona y limpieza. Desde el 8 %, sin permanencia ni cuota fija.',
    h1: 'Co-anfitrión de Airbnb en Villaviciosa, Tazones y Gijón',
    lead: 'Nos encargamos de tu vivienda turística para que tú solo cobres: el anuncio, los mensajes con los huéspedes, los precios, el check-in en persona y la limpieza. Sin permanencia y sin cuota fija: si no hay reservas, no cobramos.',
    intro: [
      'Llevar un Airbnb quita mucho tiempo: contestar mensajes a cualquier hora, ajustar los precios, coordinar la limpieza entre huéspedes y atender las incidencias. Como co-anfitriones lo hacemos por ti desde tu propio anuncio, que sigue siendo tuyo, y Airbnb nos paga nuestra parte directamente con cada reserva.',
      'Estamos en la comarca, así que si un huésped pierde la llave o falla el wifi, vamos nosotros. Además, como también somos informáticos y desarrolladores web, cuidamos las fotos y los textos de tu anuncio y, si quieres, te hacemos una web propia para recibir reservas directas sin comisión de Airbnb.',
      'Con el Decreto 4/2026 del Principado, las viviendas de uso turístico tienen que hacer una recepción en persona en las 24 horas siguientes a la llegada, y ya no se pueden poner cajas de llaves en la calle. Nuestro servicio de check-in te ayuda a cumplirlo.',
    ],
    features: [
      { icon: 'star', title: 'Anuncio que convence', text: 'Título, descripción en español, inglés y francés, orden de las fotos y ajustes para salir mejor en las búsquedas de Airbnb.' },
      { icon: 'euro', title: 'Precios y calendario', text: 'Precios según la temporada, los puentes y las fiestas de la zona, como el Festival de la Manzana, para ganar más sin dejar noches vacías.' },
      { icon: 'message', title: 'Huéspedes, los 7 días', text: 'Respondemos los mensajes, gestionamos las reservas y las reseñas, y hacemos el registro de viajeros obligatorio (SES.Hospedajes).' },
      { icon: 'key', title: 'Check-in en persona', text: 'Recibimos a los huéspedes y les entregamos las llaves, como pide el decreto de Asturias, y revisamos la vivienda al salir.' },
      { icon: 'sun', title: 'Limpieza y lavandería', text: 'Coordinamos la limpieza entre huéspedes, la ropa de cama y la reposición de lo básico (papel, gel, café).' },
      { icon: 'wrench', title: 'Incidencias y mantenimiento', text: 'Wifi, llaves, electrodomésticos o pequeños arreglos: vamos nosotros o avisamos al técnico, y te informamos de todo.' },
    ],
    faqHeading: 'Preguntas sobre la gestión de tu Airbnb',
    priceTitle: 'Planes de co-anfitrión',
    highlight: 'Oferta de lanzamiento: los 3 primeros propietarios tienen el Plan Integral al 15 % durante los 3 primeros meses.',
    priceNote: 'Comisión + IVA (21 %), calculada sobre lo que Airbnb te paga por las noches, sin contar la tarifa de limpieza, que paga el huésped. Sin permanencia: preaviso de 30 días.',
    prices: [
      { name: 'Plan Online', price: '8 %', note: 'Anuncio, precios y calendario, mensajes con huéspedes, reseñas y registro de viajeros' },
      { name: 'Plan Tranquilo', price: '14 %', note: 'Todo lo del Online + check-in y check-out en persona, coordinación de la limpieza, incidencias e informe mensual' },
      { name: 'Plan Integral', price: '18 %', note: 'Todo lo del Tranquilo + lavandería, reposición de consumibles y mantenimiento con técnicos' },
    ],
    extraPrices: [
      {
        title: 'Extras',
        note: 'Precios + IVA (21 %). Los materiales y consumibles se cobran aparte, a precio de coste.',
        prices: [
          { name: 'Puesta en marcha del anuncio', price: 'gratis', note: 'Fotos, textos y configuración. 120 € si das de baja la gestión antes de 6 meses' },
          { name: 'Ayuda con el registro VUT', price: '90 €', note: 'Preparamos la documentación de la declaración responsable en el Principado' },
          { name: 'Web propia para reservas directas', price: 'desde 350 €', note: 'Más 49 €/mes de mantenimiento' },
          { name: 'Ficha de Google del alojamiento', price: '60 €', note: 'Perfil de Empresa de Google, pago único' },
          { name: 'Check-in fuera de horario (22:00 a 8:00)', price: '15 €', note: 'Check-in suelto en el Plan Online: 20 €' },
        ],
      },
    ],
    zones: ['Villaviciosa', 'Tazones', 'Rodiles y Selorio', 'Colunga y Lastres', 'Cabranes', 'Gijón'],
    areas: ['Villaviciosa', 'Gijón', 'Colunga', 'Cabranes'],
    faqs: [
      { q: '¿Cuánto cobra un co-anfitrión de Airbnb en Asturias?', a: 'Las gestoras de Gijón y Asturias suelen cobrar entre un 15 % y un 25 % de cada reserva. Nosotros cobramos un 8 % en el Plan Online, un 14 % en el Plan Tranquilo y un 18 % en el Plan Integral, más IVA, sin cuota fija y sin permanencia.' },
      { q: '¿Tengo que darte mi cuenta de Airbnb?', a: 'No. Tú nos invitas como co-anfitriones desde tu anuncio y eliges qué permisos nos das. El anuncio, las reseñas y los ingresos siguen siendo tuyos, y puedes quitarnos el acceso cuando quieras.' },
      { q: '¿Cómo se paga la comisión?', a: 'Lo más cómodo es que Airbnb nos pague nuestra parte directamente con cada reserva, a la vez que a ti. Si no hay reservas, no cobramos nada. Te enviamos factura de cada comisión.' },
      { q: '¿Necesito tener la vivienda registrada como VUT?', a: 'Sí. En Asturias las viviendas de uso turístico tienen que estar inscritas en el registro del Principado y mostrar su número en el anuncio. Solo gestionamos viviendas registradas, y si aún no lo está te ayudamos a preparar los papeles.' },
      { q: '¿Qué pide el nuevo decreto de viviendas turísticas de Asturias?', a: 'El Decreto 4/2026 pide, entre otras cosas, recibir a los huéspedes en persona en las 24 horas siguientes a la llegada, no usar cajas de llaves en la vía pública, tener medidor de ruido, extintor y botiquín, y un seguro de responsabilidad civil. Las viviendas que ya existían tienen hasta el 3 de marzo de 2027 para adaptarse a algunos requisitos. Te ayudamos a revisarlo, aunque para dudas legales concretas te recomendamos consultar con tu gestoría.' },
      { q: '¿Hay alguna oferta para empezar?', a: 'Sí. Los 3 primeros propietarios que se apunten tienen el Plan Integral al 15 % durante los 3 primeros meses, a cambio de dejarnos contar su caso en nuestra web y de una reseña en Google.' },
    ],
  },
};
