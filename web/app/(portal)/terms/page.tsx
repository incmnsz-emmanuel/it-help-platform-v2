import type { Metadata } from "next";
import { LegalView } from "../../components/LegalView";

export const metadata: Metadata = { title: "Términos y condiciones" };

export default function TermsConditions() {
  return (
    <LegalView
      title="Términos y condiciones"
      sections={[
        {
          id: "introduccion",
          heading: "Introducción",
          paragraphs: [
            "Estos términos y condiciones regulan el uso del Centro de apoyo de TI proporcionado por la Subdirección de TI. Al acceder al portal aceptas cumplir con las disposiciones aquí descritas.",
            "Te recomendamos revisar este documento de forma periódica, ya que podemos actualizarlo cuando cambien nuestros servicios o requisitos institucionales.",
          ],
        },
        {
          id: "uso-del-servicio",
          heading: "Uso del servicio",
          paragraphs: [
            "El portal está disponible para personal de la institución con el fin de solicitar apoyo técnico, consultar información de contacto y acceder a herramientas internas.",
            "El uso debe limitarse a propósitos relacionados con tus funciones laborales. Queda prohibido emplear los recursos para actividades ajenas a la operación de la institución.",
          ],
        },
        {
          id: "cuentas-y-acceso",
          heading: "Cuentas y acceso",
          paragraphs: [
            "Algunas secciones requieren autenticación. Eres responsable de mantener la confidencialidad de tus credenciales y de cualquier actividad que ocurra bajo tu cuenta.",
            "Si detectas un acceso no autorizado, repórtalo de inmediato al equipo de Redes e Infraestructura.",
          ],
        },
        {
          id: "propiedad-intelectual",
          heading: "Propiedad intelectual",
          paragraphs: [
            "El contenido publicado en el portal, incluidos textos, marcas, logotipos y materiales gráficos, pertenece a la institución o a sus licenciantes.",
            "No está permitida la reproducción o distribución sin autorización escrita previa, salvo para uso interno relacionado con la operación institucional.",
          ],
        },
        {
          id: "limitacion-de-responsabilidad",
          heading: "Limitación de responsabilidad",
          paragraphs: [
            "El servicio se ofrece tal cual y de acuerdo con la disponibilidad de la infraestructura. La Subdirección de TI no garantiza que el portal esté libre de interrupciones o errores.",
            "En la medida permitida por la normativa aplicable, declinamos cualquier responsabilidad por daños indirectos derivados del uso del portal.",
          ],
        },
        {
          id: "modificaciones",
          heading: "Modificaciones",
          paragraphs: [
            "Podemos actualizar estos términos cuando sea necesario. La versión vigente será la publicada en esta página, e incluirá la fecha de última revisión cuando sea relevante.",
            "Si las modificaciones impactan de forma significativa el uso del portal, comunicaremos los cambios a través de los canales internos habituales.",
          ],
        },
        {
          id: "contacto",
          heading: "Contacto",
          paragraphs: [
            "Para dudas sobre estos términos puedes comunicarte con la Subdirección de TI a través del directorio interno o de los medios indicados en la sección de soporte del portal.",
          ],
        },
      ]}
    />
  );
}
