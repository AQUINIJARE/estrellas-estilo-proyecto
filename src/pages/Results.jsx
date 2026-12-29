const resultsData = [
  {
    id: 1,
    img: '/img/result/btx-intermedio.jpeg',
    alt: 'btx-intermedio',
    prefix: 'Tratamiento de ',
    product: 'BTX Extreme',
    suffix: ' en cabello con tinte natural',
  },
  {
    id: 2,
    img: '/img/result/btx-largo-moderado.jpeg',
    alt: 'btx-largo-moderado',
    prefix: 'Tratamiento de ',
    product: 'BTX Extreme',
    suffix: ' en cabello con tinte natural',
  },
  {
    id: 3,
    img: '/img/result/biotina-pelo-corto.jpeg',
    alt: 'biotina-pelo-corto',
    prefix: 'Tratamiento de ',
    product: 'Biotina & Colágeno',
    suffix: ' en cabello corto teñido',
  },
  {
    id: 4,
    img: '/img/result/hidratacion-pelo-largo.jpeg',
    alt: 'hidratacion-pelo-largo',
    prefix: 'Tratamiento de ',
    product: 'Coco y Argán',
    suffix: ' en cabello largo teñido',
  },
  {
    id: 5,
    img: '/img/result/largo-lacio.jpeg',
    alt: 'largo-lacio',
    prefix: 'Tratamiento de ',
    product: 'Coco y Argán',
    suffix: ' en cabello largo teñido',
  },
  {
    id: 6,
    img: '/img/result/melena-brillo.jpeg',
    alt: 'melena-brillo',
    prefix: 'Tratamiento de ',
    product: 'BTX Extreme',
    suffix: ' en cabello corto con tinte natural',
  },
  {
    id: 7,
    img: '/img/result/ampolla-pelo-corto.jpeg',
    alt: 'ampolla-pelo-corto',
    prefix: 'Tratamiento con ',
    product: 'Ampollas',
    suffix: ' en cabello corto teñido',
  },
  {
    id: 8,
    img: '/img/result/tratamiento-nutricion.jpeg',
    alt: 'tratamiento-nutricion',
    prefix: 'Tratamiento de ',
    product: 'Keratina y Argán',
    suffix: ' para cabello largo teñido y dañado',
  },
];

function Results() {
  return (
    <section id="galery">
      <h2>Resultados</h2>
      <div className="galery-container">
        {resultsData.map((item) => (
          <figure key={item.id}>
            <img src={item.img} alt={item.alt} />
            <figcaption>
              {item.prefix}
              <strong>{item.product}</strong>
              {item.suffix}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Results;