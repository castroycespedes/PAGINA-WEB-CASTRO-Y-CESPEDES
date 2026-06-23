import Image from "next/image";
import { displayPhone, email, facebookUrl, instagramUrl, navItems, whatsappUrl } from "@/data/site";

export function ContactSection() {
  return (
    <>
      <section className="section contactSection" id="contacto">
        <div className="container contactGrid">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2>Conversemos sobre la plataforma que tu negocio necesita</h2>
            <p>
              Estamos en Barranquilla, Atlántico, Colombia, listos para ayudarte a construir una solución clara, moderna y escalable.
            </p>
            <div className="contactDetails">
              <a href={`mailto:${email}`}>{email}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">{displayPhone}</a>
              <span>Barranquilla, Atlántico, Colombia</span>
            </div>
          </div>
          <div className="contactCard">
            <Image src="/img/logo-castro-cespedes.png" alt="Castro & Céspedes Development" width={300} height={112} />
            <h3>Atención directa</h3>
            <p>Escríbenos por correo o WhatsApp y te ayudamos a aterrizar tu proyecto.</p>
            <div className="projectActions">
              <a className="button buttonPrimary" href={`mailto:${email}`}>Enviar correo</a>
              <a className="button buttonSecondary" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container footerGrid">
          <div>
            <Image src="/img/logo-castro-cespedes.png" alt="Castro & Céspedes Development" width={260} height={98} />
            <p>Desarrollo de software empresarial a la medida.</p>
            <strong>DESARROLLADO POR CASTRO & CÉSPEDES DEVELOPMENT</strong>
          </div>
          <div>
            <h3>Enlaces</h3>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
          <div>
            <h3>Redes</h3>
            <div className="socialLinks">
              <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.6.4-1 1-1Z" /></svg>
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="16.5" cy="7.5" r="1" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
