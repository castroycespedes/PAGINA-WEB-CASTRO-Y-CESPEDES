import Image from "next/image";
import { services } from "@/data/site";
import { Icon } from "./Icons";

export function ServicesSection() {
  return (
    <section className="section servicesSection" id="servicios">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Qué hacemos</p>
          <h2>Soluciones tecnológicas adaptadas a cada operación</h2>
          <p>Diseñamos, desarrollamos e implementamos plataformas digitales según necesidades reales, con enfoque en eficiencia, control y crecimiento.</p>
        </div>
        <div className="servicesLayout">
          <div className="servicesVisual">
            <Image src="/img/soluciones-tecnologicas.png" alt="Panel de soluciones tecnológicas empresariales" width={960} height={540} />
          </div>
          <div className="serviceCards">
            {services.map((service) => (
              <article className="serviceCard" key={service.title}>
                <span className="serviceIcon">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
