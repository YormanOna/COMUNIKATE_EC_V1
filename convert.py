
import subprocess
import shutil
import re
from pathlib import Path


def limpiar_nombre(nombre):
    """Elimina caracteres no permitidos en nombres de archivo."""
    nombre = re.sub(r'[<>:"/\\|?*]', "_", nombre)
    return nombre.strip(" .")


def convertir_mp4_a_webm(carpeta, calidad=32, audio_bitrate="128k"):

    carpeta = Path(carpeta)

    if not carpeta.exists() or not carpeta.is_dir():
        print("\nError: La carpeta no existe.")
        return

    # Verificar instalacion de FFmpeg
    if shutil.which("ffmpeg") is None:
        print("\nError: FFmpeg no esta instalado o no esta en PATH.")
        return

    # Crear carpeta de salida
    carpeta_salida = carpeta / "webm"
    carpeta_salida.mkdir(exist_ok=True)

    # Buscar videos MP4
    videos = sorted([
        archivo for archivo in carpeta.iterdir()
        if archivo.is_file()
        and archivo.suffix.lower() == ".mp4"
    ])

    if not videos:
        print("\nNo se encontraron videos MP4.")
        return

    exitos = 0
    errores = 0
    omitidos = 0

    print(f"\nSe encontraron {len(videos)} videos.")
    print(f"Carpeta de salida: {carpeta_salida}")

    for indice, video in enumerate(videos, start=1):

        print("\n" + "=" * 45)
        print(f"VIDEO {indice}/{len(videos)}")
        print(f"Archivo original: {video.name}")

        # Solicitar nombre personalizado
        nuevo_nombre = input(
            "Nombre del archivo WebM (Enter para conservar): "
        ).strip()

        if not nuevo_nombre:
            nuevo_nombre = video.stem

        # Eliminar extension si fue escrita
        nuevo_nombre = Path(nuevo_nombre).stem
        nuevo_nombre = limpiar_nombre(nuevo_nombre)

        if not nuevo_nombre:
            print("Nombre no valido. Video omitido.")
            omitidos += 1
            continue

        salida = carpeta_salida / f"{nuevo_nombre}.webm"

        # Evitar sobrescribir archivos
        if salida.exists():
            print(f"El archivo ya existe: {salida.name}")
            print("Video omitido.")
            omitidos += 1
            continue

        # Comando FFmpeg
        comando = [
            "ffmpeg",
            "-hide_banner",
            "-y",
            "-i", str(video),

            # Seleccionar video y audio si existe
            "-map", "0:v:0",
            "-map", "0:a?",

            # Video VP9
            "-c:v", "libvpx-vp9",
            "-crf", str(calidad),
            "-b:v", "0",
            "-deadline", "good",
            "-cpu-used", "2",
            "-row-mt", "1",
            "-pix_fmt", "yuv420p",

            # Audio Opus
            "-c:a", "libopus",
            "-b:a", audio_bitrate,

            # Conservar metadatos
            "-map_metadata", "0",

            # Salida
            str(salida)
        ]

        print(f"\nConvirtiendo: {video.name}")
        print("Video: VP9 | Audio: Opus")
        print("Manteniendo FPS y resolucion originales...\n")

        try:
            resultado = subprocess.run(
                comando,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
                text=True
            )

            if resultado.returncode == 0 and salida.exists():
                print(f"Conversion exitosa: {salida.name}")
                exitos += 1

            else:
                print(f"Error al convertir: {video.name}")

                print(resultado.stderr[-1500:])

                if salida.exists():
                    salida.unlink()

                errores += 1

        except Exception as e:
            print(f"Error inesperado: {e}")
            errores += 1

    # Resumen
    print("\n" + "=" * 45)
    print("           RESULTADOS")
    print("=" * 45)

    print(f"Videos encontrados: {len(videos)}")
    print(f"Convertidos correctamente: {exitos}")
    print(f"Errores: {errores}")
    print(f"Omitidos: {omitidos}")
    print(f"\nArchivos guardados en:\n{carpeta_salida}")

    print("=" * 45)


if __name__ == "__main__":

    print("=" * 45)
    print("       CONVERSOR MP4 A WEBM")
    print("           VP9 + OPUS")
    print("=" * 45)

    ruta = input("\nIntroduce la ruta de la carpeta: ").strip()
    ruta = ruta.strip('"').strip("'")

    convertir_mp4_a_webm(
        carpeta=ruta,
        calidad=32,
        audio_bitrate="128k"
    )
