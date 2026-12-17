import React, { useState } from "react";
import "../../styles/Cursos/Periodismo.css";
import { UnavailableCourseNotice } from "../../components/UnavailableCourseNotice";

import imgOratoria from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_UNO.png";
import imgDepor from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_DOS.png";
import imgRadial from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_TRES.png";
import imgRRPP from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_CUATRO.png";
import imgMedia from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_CINCO.png";
import imgPresentador from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_SEIS.png";
import imgPequenosOradores from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSOS_SIETE.webp";
import imgTallerLocucion from "../../img/Cursos/Periodismo/Imagenes_Cursos/CURSO_OCHO.webp";

export function Periodismo() {
  const [unavailableCourse, setUnavailableCourse] = useState("");
  const cursos = [
    { 
      href: "/cursos/comunicacion/oratoria-locucion", 
      img: imgOratoria, 
      title: "Oratoria y Locución",
      duration: "24 horas",
      level: "Básico - Intermedio"
    },
    { 
      href: "/cursos/comunicacion/pequenos-oradores", 
      img: imgPequenosOradores, 
      title: "Pequeños Oradores",
      duration: "16 horas",
      level: "5 a 11 años"
    },
    { 
      href: "/cursos/comunicacion/taller-locucion-comercial-acting", 
      img: imgTallerLocucion, 
      title: "Taller de Locución Comercial y Acting",
      duration: "6 horas",
      level: "Todo público",
      isTaller: true,
      badgeText: "Taller",
      badgeIcon: "fas fa-star"
    },
    { 
      href: "/cursos/comunicacion/periodismo-deportivo", 
      img: imgDepor, 
      title: "Periodismo Deportivo",
      duration: "40 horas",
      level: "Intermedio"
    },
    { 
      href: "/cursos/comunicacion/locucion-radial", 
      img: imgRadial, 
      title: "Locución Radial",
      duration: "35 horas",
      level: "Básico"
    },
    { 
      href: "/cursos#periodismo",
      img: imgRRPP, 
      title: "Relaciones Públicas",
      duration: "30 horas",
      level: "Intermedio"
    },
    { 
      href: "/cursos/comunicacion/media-training", 
      img: imgMedia, 
      title: "Media Training",
      duration: "25 horas",
      level: "Avanzado"
    },
    { 
      href: "/cursos/comunicacion/presentador-tv-medios-digitales", 
      img: imgPresentador, 
      title: "Presentador de TV y Medios Digitales",
      duration: "40 horas",
      level: "Intermedio - Avanzado"
    }
  ];

  return (
    <section className="periodismo-container" id="periodismo">
      {/* Título de sección */}
      <div className="periodismo-header">
        <div className="periodismo-title-wrapper">
          <i className="fas fa-microphone-alt"></i>
          <h2>Comunicación</h2>
          <i className="fas fa-microphone-alt"></i>
        </div>
        <p className="periodismo-description">Desarrolla tus habilidades en comunicación y medios profesionales</p>
      </div>

      {/* Grid de cursos */}
      <div className="periodismo-grid">
        {cursos.map((curso, index) => (
          <a 
            key={index}
            href={curso.href} 
            className={`periodismo-card ${curso.isTaller ? "periodismo-card--taller" : ""}`}
            onClick={(event) => {
              if (curso.title === "Relaciones Públicas") {
                event.preventDefault();
                setUnavailableCourse(curso.title);
              }
            }}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="periodismo-image-wrapper">
              <img src={curso.img} alt={curso.title} loading="lazy" decoding="async" />
              <div className={`periodismo-badge ${curso.isTaller ? "periodismo-badge--taller" : ""}`}>
                <i className={curso.badgeIcon || "fas fa-certificate"}></i> {curso.badgeText || "Certificado"}
              </div>
            </div>
            <div className="periodismo-overlay">
              <h3 className="periodismo-course-title">{curso.title}</h3>
              <div className="periodismo-info">
                <span className="periodismo-info-item">
                  <i className="far fa-clock"></i> {curso.duration}
                </span>
                <span className="periodismo-info-item">
                  <i className="fas fa-signal"></i> {curso.level}
                </span>
              </div>
              <div className="periodismo-cta">
                Ver más <i className="fas fa-arrow-right"></i>
              </div>
            </div>
          </a>
        ))}
      </div>
      {unavailableCourse && (
        <UnavailableCourseNotice
          course={unavailableCourse}
          onClose={() => setUnavailableCourse("")}
        />
      )}
    </section>
  );
}
