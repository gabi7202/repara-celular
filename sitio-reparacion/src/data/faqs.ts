/**
 * Preguntas frecuentes visibles en la home. Esta es la única fuente: de aquí
 * se pintan el acordeón (`FaqSection`) y el JSON-LD `FAQPage` del `<head>`,
 * para que Google siempre vea exactamente lo mismo que el visitante.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Los precios publicados son los finales?',
    answer:
      'Los precios de la web son orientativos y ya incluyen instalación. Al revisar tu iPhone confirmamos el precio final y cualquier detalle antes de empezar: nunca se realiza un trabajo que no hayas autorizado.',
  },
  {
    question: '¿Por qué sus precios son más económicos que en una plaza?',
    answer:
      'Porque no tenemos local en una plaza ni pagamos renta alta: operamos de forma digital y ese gasto fijo no se suma a tu reparación. El ahorro no está en la calidad de la pieza: la opción más económica es la Incell, la más accesible, y también puedes elegir OEM, OLED, OLED Premium u original de equipo según tu modelo, cada una con su precio publicado o a cotizar. Revisamos tu iPhone y te confirmamos el precio final y el tiempo antes de empezar.',
  },
  {
    question: '¿Ofrecen recolección a domicilio?',
    answer:
      'Sí. En las colonias prioritarias ofrecemos recolección y entrega GRATIS: recogemos tu celular, lo llevamos a reparación y te lo entregamos de vuelta sin costo de traslado. Selecciona tu colonia en la página de reparación por zona y agenda por WhatsApp. El día y horario se coordinan previamente; para otras colonias puedes consultar si el beneficio está disponible.',
  },
  {
    question: '¿El diagnóstico técnico tiene costo?',
    answer:
      'No todos los servicios requieren un diagnóstico avanzado. En reparaciones de tarjeta lógica, fallas de señal o humedad, puede ser necesario hacer pruebas técnicas más profundas y, en ocasiones, abrir o desmontar el equipo. Cuando se necesita ese diagnóstico, puede costar entre $250 y $500 MXN, según la complejidad. Siempre te informamos el importe y pedimos tu autorización antes de comenzar. Si autorizas la reparación con ReparaCel, el costo del diagnóstico se descuenta del total. La liberación de operador no está incluida en estos casos: se cotiza comprobando compatibilidad.',
  },
  {
    question: '¿La liberación de operador requiere diagnóstico técnico?',
    answer:
      'No. Si tu iPhone funciona correctamente y solo quieres utilizarlo con otra compañía, no hace falta revisar la tarjeta lógica ni desmontar el equipo. Verificamos el modelo, el operador de origen y el tipo de bloqueo para confirmar si la liberación es viable y cuánto cuesta. No iniciamos el proceso sin tu autorización.',
  },
  {
    question: '¿Cuánto cuesta el cambio de tapa trasera?',
    answer:
      'El cambio de tapa trasera cuesta $1,100 MXN en iPhone 11, 12 y 13, incluidos los modelos Pro; $1,300 MXN en iPhone 11, 12 y 13 Pro Max; $1,500 MXN en iPhone 14, 15 y 16; $1,600 MXN en los modelos Plus y Pro de esas generaciones; y $1,700 MXN en los Pro Max de iPhone 14 en adelante. Para otros modelos, consúltanos por WhatsApp para confirmar el precio.',
  },
  {
    question: '¿Cuánto cuesta la reprogramación de pieza?',
    answer:
      'La reprogramación para quitar el aviso de pieza desconocida cuesta $500 MXN en modelos anteriores al iPhone 15 y $1,000 MXN en iPhone 15 y posteriores. Es un servicio opcional, se contrata por separado y no está incluido en el cambio de pantalla o batería.',
  },
  {
    question: '¿También reparan celulares Android?',
    answer:
      'Sí. Los celulares Android se cotizan por WhatsApp: escríbenos la marca, el modelo y la falla (pantalla, batería, centro de carga, humedad, etc.) y te compartimos precio, disponibilidad y tiempo estimado. No publicamos tarifas de Android porque varían según el equipo y la pieza.',
  },
  {
    question: '¿Quién responde en WhatsApp?',
    answer:
      'Las respuestas en WhatsApp son generadas por un agente de IA para atenderte rápido. Si necesitas un humano, escribe «soporte» en el chat y te canalizamos con una persona del equipo.',
  },
  {
    question: '¿Qué diferencia hay entre las opciones de pantalla?',
    answer:
      'La Incell es la opción más accesible y funcional; la OEM ofrece mejor brillo; la OLED y la OLED Premium mejoran la calidad de imagen; la Original de equipo es la pantalla original para modelos compatibles; y en el iPhone 14 Pro hay además una opción de 120 Hz. En la página de tu modelo puedes comparar precios y qué incluye cada una.',
  },
  {
    question: '¿Cuánto tarda la reparación?',
    answer:
      'Los servicios con precio publicado tienen un tiempo estimado de 1 a 1.5 horas. Los servicios que se cotizan por WhatsApp —tapa trasera, humedad, problemas de señal, entre otros— dependen del diagnóstico y te confirmamos el tiempo antes de intervenir.',
  },
  {
    question: '¿Mi modelo aparece como «Cotizar por WhatsApp», lo pueden reparar?',
    answer:
      'Sí. Los modelos y servicios marcados así se atienden igual: escríbenos con tu modelo y el servicio que necesitas y te compartimos precio, disponibilidad y tiempo estimado.',
  },
  {
    question: '¿Qué hago si mi iPhone se mojó?',
    answer:
      'No lo cargues ni lo prendas: la electricidad acelera la corrosión. Escríbenos lo antes posible y tráelo para revisar la placa y los componentes afectados. Después del diagnóstico te decimos con honestidad qué se puede rescatar y cuánto cuesta.',
  },
  {
    question: '¿Necesito hacer cita?',
    answer:
      'No es obligatoria. Puedes escribirnos por WhatsApp para confirmar disponibilidad y coordinar tu visita de lunes a domingo de 9:00 a 19:30, o acudir al punto de atención en Tapachula. Te recomendamos confirmar antes de salir.',
  },
];
