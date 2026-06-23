import { whatsappUrl } from "@/data/site";
import Image from "next/image";

export function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="heroBg">
        <Image src="/img/soluciones-unicas.png" alt="Soluciones tecnológicas para retail, construcción, restaurantes y logística" fill priority />
      </div>
      <div className="heroOverlay" />
      <div className="container heroContent">
        <p className="eyebrow">Software empresarial a la medida</p>
        <h1>Soluciones digitales que hacen crecer tu operación</h1>
        <p className="heroLead">
          Creamos plataformas modernas para pequeños y medianos negocios que necesitan optimizar procesos, automatizar tareas y tomar decisiones con datos.
        </p>
        <div className="heroActions">
          <a className="button buttonPrimary" href="#proyectos">
            Ver proyectos
          </a>
          <a className="button buttonSecondary" href={whatsappUrl} target="_blank" rel="noreferrer">
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
