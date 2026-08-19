import Image from "next/image";

export function ProjectCover({
  image,
  title,
  eyebrow,
  featured = false,
}: {
  image: string;
  title: string;
  eyebrow: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-[#090b12] ${
        featured ? "aspect-[16/9] min-h-[16rem] sm:min-h-[22rem]" : "aspect-[16/10]"
      }`}
    >
      <Image
        src={image}
        alt={`${eyebrow}: ${title}`}
        fill
        sizes={
          featured
            ? "(min-width: 1024px) 1120px, 100vw"
            : "(min-width: 768px) 50vw, 100vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        priority={featured}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2/90">
          {eyebrow}
        </p>
        <p
          className={`mt-2 max-w-2xl font-display font-semibold tracking-tight text-white ${
            featured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-lg sm:text-xl"
          }`}
        >
          {title}
        </p>
      </div>
    </div>
  );
}
