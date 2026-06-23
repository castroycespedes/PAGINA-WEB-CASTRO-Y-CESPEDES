import Image from "next/image";

export function MissionVisionSection() {
  return (
    <section className="section splitSection" id="mision">
      <div className="container splitGrid">
        <div className="sectionCopy">
          <p className="eyebrow">Quiénes somos</p>
          <h2>Una pareja emprendedora creando tecnología para empresas reales</h2>
          <p>
            Castro & Céspedes Development nace de la pasión por construir herramientas accesibles, útiles y pensadas para el día a día de cada negocio. Llevamos más de 5 años acompañando empresas de distintos sectores con soluciones digitales claras, escalables y cercanas.
          </p>
          <div className="missionGrid">
            <article>
              <h3>Misión</h3>
              <p>Impulsar a pequeños y medianos negocios a través de soluciones tecnológicas innovadoras que simplifican sus procesos y potencian su crecimiento.</p>
            </article>
            <article>
              <h3>Visión</h3>
              <p>Ser líderes en desarrollo de software empresarial en Colombia y expandir nuestras soluciones a toda Latinoamérica, inspirando confianza y calidad en cada proyecto.</p>
            </article>
          </div>
        </div>
        <div className="imagePanel">
          <Image src="/img/quienes-somos.png" alt="Ciudad conectada con sectores de construcción y tecnología" width={960} height={540} />
        </div>
      </div>
    </section>
  );
}
