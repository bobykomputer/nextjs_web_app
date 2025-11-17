'use client'
//import { motion } from "framer-motion";
//import Image from "next/image";
import Carousel from "./components/carousel2";
import itemsJson from "../public/items.json";
import DesertBackground from './components/DesertBackground';



export default function Home() {
  const { bootstrap } = itemsJson.items; // <- accès correct au JSON
  return (
    <>
      <DesertBackground intensity={200} />
      
      <main className="relative z-10 text-white p-20 min-h-screen">
        {/*<h1 className="text-6xl font-bold drop-shadow-lg">👊 Bud & Terence Style !</h1>
        <p className="mt-4 text-2xl">Défile pour voir l’effet de parallax...</p>*/}

        
      

      <div className="max-w-5xl mx-auto py-10">
        <Carousel items={bootstrap} />
      </div>

      <p className="text-center text-2xl font-bold textombre">Terence Hill et Bud Spencer dans Trinita.</p>

      <div style={{ height: '400vh' }} /> {/* pour permettre le scroll et tester */}

      </main>

     
    </>
  );
}
