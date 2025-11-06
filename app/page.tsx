//import Image from "next/image";
import Carousel from "./components/carousel2";
import itemsJson from "../public/items.json";



export default function Home() {
  const { bootstrap } = itemsJson.items; // <- accès correct au JSON
  return (
    <>
      <div className="flex flex-row mt-5">
        
        <div className="flex flex-1  justify-center bg-blue-500 h-20">
          <p className="text-lg text-black">titi</p>
        </div>
        
        <div className="flex flex-1  justify-center bg-amber-200">
          <p className="text-lg text-black">toto</p>
        </div>

        <div className="flex flex-1  justify-center bg-red-500">
          <p className="text-lg text-black">tata</p>
        </div>

      </div>
      <div className="max-w-md mx-auto py-10">
      <Carousel items={bootstrap} />
    </div>
    </>
  );
}
