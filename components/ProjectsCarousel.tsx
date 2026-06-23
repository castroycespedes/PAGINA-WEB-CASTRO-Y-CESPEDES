import Image from "next/image";
import type { TouchEvent } from "react";
import { useMemo, useState } from "react";
import { projects, whatsappUrl } from "@/data/site";

export function ProjectsCarousel() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  const touchHandlers = useMemo(() => {
    let startX = 0;
    return {
      onTouchStart: (event: TouchEvent) => {
        startX = event.touches[0].clientX;
      },
      onTouchEnd: (event: TouchEvent) => {
        const endX = event.changedTouches[0].clientX;
        if (Math.abs(startX - endX) < 40) return;
        setActive((current) => (startX > endX ? (current + 1) % projects.length : (current - 1 + projects.length) % projects.length));
      }
    };
  }, []);

  const move = (direction: number) => {
    setActive((current) => (current + direction + projects.length) % projects.length);
  };

  return (
    <section className="section projectsSection" id="proyectos">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Proyectos</p>
          <h2>Productos que evolucionan con tu negocio</h2>
          <p>Partimos de bases sólidas y las adaptamos a la realidad de cada sector para acelerar tiempos, reducir costos y mantener flexibilidad.</p>
        </div>

        <div className="carousel" {...touchHandlers}>
          <button className="carouselArrow left" type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}>
            ‹
          </button>
          <article className="projectSlide">
            <div className="projectGallery" aria-label={`Capturas de ${project.name}`}>
              {project.images.map((image, index) => (
                <div className={`projectImage ${index === 0 ? "projectImageMain" : ""}`} key={image.src}>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
              ))}
            </div>
            <div className="projectInfo">
              <span className="projectTag">{project.tag}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="projectHighlights" aria-label={`Funciones destacadas de ${project.name}`}>
                {project.highlights.map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>
              <div className="projectActions">
                {project.url ? (
                  <a className="button buttonPrimary" href={project.url} target="_blank" rel="noreferrer">
                    Solicitar Demo
                  </a>
                ) : (
                  <a className="button buttonPrimary" href="#contacto">
                    Saber más
                  </a>
                )}
                <a className="button buttonSecondary" href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
          <button className="carouselArrow right" type="button" aria-label="Siguiente proyecto" onClick={() => move(1)}>
            ›
          </button>
        </div>

        <div className="dots" role="tablist" aria-label="Selección de proyectos">
          {projects.map((item, index) => (
            <button key={item.name} className={index === active ? "activeDot" : ""} type="button" aria-label={`Ver ${item.name}`} onClick={() => setActive(index)} />
          ))}
        </div>
      </div>
    </section>
  );
}
