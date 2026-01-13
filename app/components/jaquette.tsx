
//import Image from "next/image";

export interface JaquetteProps {
  image: string;
  nom?: string;
  className?: string;
}

export default function Jaquette({ image, nom, className }: JaquetteProps) {
  return (
    <div className={`flex w-full ${className || ""}`}>
      <img
        src={`/nextjs/assets/jaquette/${image}`}
        alt={nom || ""}
        //width={2000}
        //height={1000}
        loading="lazy"
        className="w-auto h-40 hover:scale-[1.7] mr-8 mb-2 md:ml-70"
        //priority
      />
      {nom && <p className="my-auto text-sm md:text-2xl textombre">{nom}</p>}
    </div>
  );
}

