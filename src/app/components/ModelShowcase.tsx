import Image from "next/image";
import { modelShowcase } from "../data";

// Real result: 3D resistivity model from 8 ERT lines, shown in the hero.
export default function ModelShowcase() {
  const [main, ...rest] = modelShowcase.images;

  return (
    <figure>
      <div className="showcase">
        <a href={main.src} target="_blank" rel="noopener noreferrer" className="plate plate-main">
          <Image
            src={main.src}
            alt={main.alt}
            width={main.width}
            height={main.height}
            quality={90}
            preload
            sizes="(min-width: 1216px) 1136px, calc(100vw - 2.5rem)"
            className="plate-img"
          />
          <span className="plate-label">{main.label}</span>
        </a>
        {rest.map((img) => (
          <a
            key={img.src}
            href={img.src}
            target="_blank"
            rel="noopener noreferrer"
            className="plate"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              quality={90}
              sizes="(min-width: 1216px) 560px, (min-width: 768px) 50vw, calc(100vw - 2.5rem)"
              className="plate-img"
            />
            <span className="plate-label">{img.label}</span>
          </a>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-ink-2 max-w-[72ch]">
        {modelShowcase.caption}
      </figcaption>
    </figure>
  );
}
