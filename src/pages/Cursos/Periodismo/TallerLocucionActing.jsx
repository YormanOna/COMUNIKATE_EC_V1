import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import IMAGENTallerLocucion from '../../../img/Cursos/Periodismo/taller_locucion.webp';
import { NavigationMenu } from '../../../components/NavBar';
import { CourseBackButton } from '../../../components/CourseBackButton';
import { Footer } from '../../../components/footer';
import tallerData from '../../../data/cursos/tallerLocucionActing.json';

export function TallerLocucionActing() {
  useEffect(() => {
    document.title = "Taller de Locución Comercial y Acting | Comunikate Ecuador";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ overflowX: 'hidden', width: '100%', maxWidth: '100vw' }}>
      <NavigationMenu />

      <div className="SectionTilteBlack">
        <h1>{tallerData.categoria}</h1>
      </div>

      <div className="SectionTitleOrange">
        <h1>{tallerData.titulo}</h1>
      </div>

      <CourseBackButton />

      {/* Contenedor Principal: Información y Sidebar */}
      <div className="container-SectionInfo">
        <div className="text-info-container">

          <div className="text-box-info">
            <h3 className="title-ObjeInfo">PRESENTACIÓN:</h3>
            {tallerData.presentacion.split('\n').map((parrafo, idx) => (
              <p key={idx}>{parrafo}</p>
            ))}
          </div>

          <div className="text-box-info">
            <h3 className="title-ObjeInfo">OBJETIVO GENERAL:</h3>
            <p>{tallerData.objetivoGeneral}</p>
          </div>

          <div className="text-box-info">
            <h3 className="title-ObjeInfo">CONTENIDO:</h3>
            <div className="course-modules-wrapper">
              {tallerData.modulos.map((modulo, idx) => (
                <div key={idx} className="course-module-card">
                  <div className="course-module-header">
                    <h4 className="course-module-title">{modulo.titulo}</h4>
                  </div>
                  <ul className="course-module-list">
                    {modulo.temas.map((tema, tIdx) => (
                      <li key={tIdx} className="course-module-item">{tema}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar con Imagen y Ficha Técnica */}
        <aside className="imagen-info-content" aria-label="Ficha técnica del taller">
          <img src={IMAGENTallerLocucion} alt="Taller de Locución Comercial y Acting en Comunikate" />
          <div className="info-overlay">

            <div>
              <strong>MODALIDADES DISPONIBLES</strong>
              <p style={{ margin: '4px 0 6px', fontSize: '0.85rem' }}>Presencial en:</p>
              <div className="course-cities-pills">
                {tallerData.fichaTecnica.modalidades.presencial.map((ciudad, idx) => (
                  <span key={idx} className="course-city-pill">{ciudad}</span>
                ))}
              </div>
              <span className="course-virtual-badge">{tallerData.fichaTecnica.modalidades.virtual}</span>
            </div>

            <p><strong>MÉTODO EDUCATIVO</strong> {tallerData.fichaTecnica.metodoEducativo}</p>
            <p><strong>DURACIÓN</strong> {tallerData.fichaTecnica.duracion}</p>
            <p><strong>REQUISITOS</strong> {tallerData.fichaTecnica.requisitos}</p>
            <p><strong>CERTIFICADO</strong> {tallerData.fichaTecnica.certificado}</p>
            <p><strong>¿A QUIÉN VA DIRIGIDO?</strong> {tallerData.fichaTecnica.dirigidoA}</p>
            <p><strong>INSTRUCTORES PROFESIONALES</strong> {tallerData.fichaTecnica.instructores}</p>

            <Link to="/inscripciones" className="course-sidebar-cta">
              Inscríbete Aquí
            </Link>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default TallerLocucionActing;
