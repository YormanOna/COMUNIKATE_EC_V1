
from pathlib import Path
from PIL import Image, ImageOps, ImageSequence
import re


def limpiar_nombre(nombre):
    nombre = re.sub(r'[<>:"/\\|?*]', "_", nombre)
    return nombre.strip(" .")


def convertir_imagenes_a_webp(carpeta, calidad=85):

    carpeta = Path(carpeta)

    if not carpeta.exists() or not carpeta.is_dir():
        print("\nError: La carpeta no existe.")
        return

    carpeta_salida = carpeta / "webp"
    carpeta_salida.mkdir(exist_ok=True)

    # Extensiones compatibles con Pillow
    extensiones = {
        extension.lower()
        for extension in Image.registered_extensions()
    }

    imagenes = [
        archivo for archivo in sorted(carpeta.iterdir())
        if archivo.is_file()
        and archivo.suffix.lower() in extensiones
        and archivo.suffix.lower() != ".webp"
    ]

    if not imagenes:
        print("\nNo se encontraron imagenes compatibles.")
        return

    exitos = 0
    errores = 0
    omitidos = 0

    print(f"\nSe encontraron {len(imagenes)} imagenes.")
    print(f"Carpeta de salida: {carpeta_salida}")

    for indice, imagen_path in enumerate(imagenes, start=1):

        print("\n" + "=" * 45)
        print(f"IMAGEN {indice}/{len(imagenes)}")
        print(f"Archivo original: {imagen_path.name}")

        nuevo_nombre = input(
            "Nombre de salida (Enter para conservar): "
        ).strip()

        if not nuevo_nombre:
            nuevo_nombre = imagen_path.stem

        nuevo_nombre = Path(nuevo_nombre).stem
        nuevo_nombre = limpiar_nombre(nuevo_nombre)

        if not nuevo_nombre:
            print("Nombre no valido. Imagen omitida.")
            omitidos += 1
            continue

        salida = carpeta_salida / f"{nuevo_nombre}.webp"

        if salida.exists():
            print(f"El archivo ya existe: {salida.name}")
            print("Imagen omitida.")
            omitidos += 1
            continue

        try:
            with Image.open(imagen_path) as img:

                # Detectar si la imagen es animada
                es_animada = getattr(img, "is_animated", False)
                tiene_transparencia = (
                    "A" in img.getbands()
                    or "transparency" in img.info
                )

                if es_animada:

                    frames = []
                    duraciones = []

                    for frame in ImageSequence.Iterator(img):

                        frame = frame.copy()

                        if tiene_transparencia:
                            frame = frame.convert("RGBA")
                        else:
                            frame = frame.convert("RGB")

                        frames.append(frame)
                        duraciones.append(
                            frame.info.get(
                                "duration",
                                img.info.get("duration", 100)
                            )
                        )

                    frames[0].save(
                        salida,
                        format="WEBP",
                        save_all=True,
                        append_images=frames[1:],
                        duration=duraciones,
                        loop=img.info.get("loop", 0),
                        quality=calidad,
                        method=6
                    )

                    for frame in frames:
                        frame.close()

                    print("Animacion convertida correctamente.")

                else:

                    # Corregir orientacion EXIF
                    img = ImageOps.exif_transpose(img)

                    if tiene_transparencia:
                        img = img.convert("RGBA")
                    else:
                        img = img.convert("RGB")

                    # Conservar perfil de color ICC si existe
                    opciones = {
                        "format": "WEBP",
                        "quality": calidad,
                        "method": 6
                    }

                    if "icc_profile" in img.info:
                        opciones["icc_profile"] = img.info["icc_profile"]

                    img.save(salida, **opciones)

                    print("Imagen convertida correctamente.")

                if salida.exists():
                    print(f"Archivo generado: {salida.name}")
                    exitos += 1
                else:
                    errores += 1

        except Exception as e:
            print(f"Error convirtiendo {imagen_path.name}: {e}")

            if salida.exists():
                salida.unlink()

            errores += 1

    print("\n" + "=" * 45)
    print("          RESULTADOS")
    print("=" * 45)

    print(f"Imagenes encontradas: {len(imagenes)}")
    print(f"Convertidas correctamente: {exitos}")
    print(f"Errores: {errores}")
    print(f"Omitidas: {omitidos}")
    print(f"\nArchivos guardados en:\n{carpeta_salida}")

    print("=" * 45)


if __name__ == "__main__":

    print("=" * 45)
    print("       CONVERSOR DE IMAGENES A WEBP")
    print("=" * 45)

    ruta = input("\nIntroduce la ruta de la carpeta: ").strip()
    ruta = ruta.strip('"').strip("'")

    convertir_imagenes_a_webp(
        carpeta=ruta,
        calidad=85
    )
