import Image from "next/image";
import type { SelectionDevice } from "../../lib/catalog/comparison";

export function SelectionPicture({ image, large = false }: { image: SelectionDevice["image"]; large?: boolean }) {
  return (
    <span className={`selection-picture${large ? " selection-picture-large" : ""}`}>
      {image
        ? <Image src={image.src} alt={image.alt} fill sizes={large ? "100px" : "34px"} />
        : <span className="selection-picture-placeholder"><i aria-hidden="true" /><span className="sr-only">Foto pendiente</span></span>}
    </span>
  );
}
