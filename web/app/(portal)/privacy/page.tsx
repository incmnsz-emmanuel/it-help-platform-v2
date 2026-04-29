import type { Metadata } from "next";
import { LegalView } from "../../components/LegalView";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacyPolicy() {
  return (
    <LegalView
      title="Política de privacidad"
      sections={[
        {
          id: "alcance",
          heading: "Alcance",
          paragraphs: [
            "Esta política describe cómo el Centro de apoyo de TI recopila, utiliza y protege la información personal del personal de la institución que accede al portal.",
            "Se aplica a la información tratada por las herramientas y servicios disponibles en este sitio, así como a la operación interna de la Subdirección de TI.",
          ],
        },
        {
          id: "informacion-que-recopilamos",
          heading: "Información que recopilamos",
          paragraphs: [
            "Recopilamos datos de identificación institucional, como nombre, área, extensión telefónica y correo electrónico, cuando son necesarios para brindarte soporte.",
            "También registramos datos técnicos como tipo de dispositivo, navegador y eventos de uso para diagnosticar incidentes y mejorar el servicio.",
          ],
        },
        {
          id: "uso-de-la-informacion",
          heading: "Uso de la información",
          paragraphs: [
            "Utilizamos los datos para atender tickets de soporte, dar seguimiento a solicitudes, generar reportes operativos y mejorar las herramientas que ofrecemos.",
            "No comercializamos información personal ni la compartimos con terceros para fines distintos a los descritos en esta política.",
          ],
        },
        {
          id: "conservacion",
          heading: "Conservación",
          paragraphs: [
            "Conservamos la información el tiempo necesario para cumplir los fines descritos y atender obligaciones administrativas o de auditoría.",
            "Cuando los datos dejan de ser necesarios se eliminan o se anonimizan conforme a los procedimientos internos vigentes.",
          ],
        },
        {
          id: "seguridad",
          heading: "Seguridad",
          paragraphs: [
            "Aplicamos controles técnicos y organizativos para proteger la información frente a accesos no autorizados, pérdida o alteración.",
            "El equipo de Redes e Infraestructura monitorea de manera continua la operación del portal y de sus servicios asociados.",
          ],
        },
        {
          id: "tus-derechos",
          heading: "Tus derechos",
          paragraphs: [
            "Puedes solicitar acceso, rectificación o eliminación de tus datos personales contactando a la Subdirección de TI a través del directorio interno.",
            "Atenderemos tu solicitud en los plazos establecidos por la normativa institucional aplicable.",
          ],
        },
        {
          id: "cambios-a-esta-politica",
          heading: "Cambios a esta política",
          paragraphs: [
            "Podemos actualizar esta política cuando cambien nuestras prácticas o el marco normativo. Publicaremos la versión vigente en esta misma página.",
          ],
        },
      ]}
    />
  );
}
