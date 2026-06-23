import Image from "next/image";

const steps = ["Validamos", "Diseñamos", "Desarrollamos", "Implementamos", "Acompañamos"];

export function ProcessSection() {
  return (
    <section className="section processSection">
      <div className="container processGrid">
        <div>
          <p className="eyebrow">Proceso</p>
          <h2>Un ciclo continuo que genera resultados medibles</h2>
          <p>
            Acompañamos cada proyecto desde el entendimiento del negocio hasta la evolución de la plataforma, cuidando metodología, claridad y calidad técnica.
          </p>
          <div className="stepList">
            {steps.map((step, index) => (
              <span key={step}>
                {String(index + 1).padStart(2, "0")} / {step}
              </span>
            ))}
          </div>
        </div>
        <div className="imagePanel imagePanelDark">
          <Image src="/img/proceso-continuo.png" alt="Proceso continuo de validación, diseño, desarrollo e implementación" width={960} height={540} />
        </div>
      </div>
    </section>
  );
}
