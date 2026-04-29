import type { Metadata } from "next";
import { LegalView } from "../../components/LegalView";

export const metadata: Metadata = { title: "Acerca de" };

export default function About() {
  return (
    <LegalView
      title="Acerca de"
      sections={[
        {
          id: "que-es",
          heading: "¿Qué es el Centro de apoyo de TI?",
          paragraphs: [
            "El Centro de apoyo de TI es un portal interno que reúne en un solo lugar los recursos, herramientas y canales de contacto que la Subdirección de TI ofrece al personal de la institución.",
            "Su objetivo es facilitar la solicitud de soporte, el acceso al directorio institucional y el descubrimiento de utilidades que apoyan la operación diaria.",
          ],
        },
        {
          id: "equipos",
          heading: "Equipos que lo componen",
          paragraphs: [
            "Redes e Infraestructura se encarga de la disponibilidad y seguridad de los servicios tecnológicos. Desarrollo y Mantenimiento de Sistemas atiende los aplicativos internos y la evolución de las herramientas de la institución.",
            "Ambos equipos colaboran para mantener el portal actualizado y para incorporar nuevas funcionalidades a partir de las necesidades reportadas por las áreas usuarias.",
          ],
        },
        {
          id: "como-usarlo",
          heading: "Cómo usarlo",
          paragraphs: [
            "Desde la página de inicio puedes acceder a las herramientas disponibles. Cada tarjeta describe el propósito del recurso y te lleva a su sección correspondiente.",
            "El menú de la cabecera incluye accesos rápidos a información sobre la Subdirección de TI, así como a la documentación legal del portal.",
          ],
        },
        {
          id: "soporte",
          heading: "Soporte",
          paragraphs: [
            "Si tienes preguntas, sugerencias o reportas un incidente, utiliza la opción Soporte de TI para comunicarte con el equipo correspondiente.",
            "Tu retroalimentación nos ayuda a priorizar mejoras y a evolucionar el portal de acuerdo con las necesidades reales del personal.",
          ],
        },
        {
          id: "version",
          heading: "Versión",
          paragraphs: [
            "Esta versión del portal corresponde a una etapa temprana en la que se publican gradualmente nuevas herramientas. Algunas tarjetas se muestran en estado En desarrollo mientras se preparan para liberación.",
          ],
        },
      ]}
    />
  );
}
