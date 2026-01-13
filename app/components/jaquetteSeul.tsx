

export interface JaquetteProps {
  image: string;
  altnom?: string;
  className?: string;
}

export default function Jaquetteseul({ image, altnom, className }: JaquetteProps) {
  return (
    <div className={`${className || ""}`}>
      <img
        src={`/nextjs/assets/jaquette/${image}`}
        alt={altnom || ""}
        loading="lazy"
        className="md:w-auto md:h-50 md:hover:scale-[1.5]"

      />
    </div>
  );
}
