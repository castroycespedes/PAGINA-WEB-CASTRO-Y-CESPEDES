import Image from "next/image";

const benefits = ["Menor carga operativa", "Información centralizada", "Mayor trazabilidad", "Escalabilidad", "Mejor experiencia de usuario", "Decisiones con datos"];

export function BenefitsSection() {
  return (
    <section className="section benefitsSection">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Impacto operativo</p>
          <h2>Beneficios para los clientes</h2>
        </div>
        <div className="benefitsLayout">
          <div className="benefitList">
            {benefits.map((benefit, index) => (
              <span key={benefit}>
                {index + 1}. {benefit}
              </span>
            ))}
          </div>
          <div className="imagePanel imagePanelLight">
            <Image src="/img/beneficios-clientes.png" alt="Beneficios operativos para clientes" width={960} height={540} />
          </div>
        </div>
      </div>
    </section>
  );
}
