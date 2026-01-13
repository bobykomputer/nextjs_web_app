'use client'
import Carousel from "./components/carousel";
import itemsJson from "../public/items.json";
import DesertBackground from './components/DesertBackground';
import Jaquetteseul from "./components/jaquetteSeul";



export default function Home() {
  const { bootstrap } = itemsJson.items; // <- accès au JSON
  return (
    <>
      <DesertBackground intensity={200} />
      
      <main className="relative z-10 text-white p-5 md:p-20 min-h-screen">

        <p className="text-center text-sm md:text-2xl font-bold underline textombre mt-18 md:mt-8">Terence Hill et Bud Spencer dans Trinita :</p>
        <div className="max-w-5xl mx-auto py-5 md:py-10">
          <Carousel items={bootstrap} />
        </div>

        <p className="text-center test-sm md:text-2xl font-bold textombre underline">Synopsis :</p>
        <p className="text-sm md:text-lg font-bold textombre mb-18">Trinita tireur émérite, retrouve par hasard son frère Bambino qui a usurpé l’identité du shérif local. Dans la vallée voisine, les menaces que subit une communauté de mormons de la part d’un terrible homme d’affaires et de ses hommes de main, va obliger les deux frères à venir faire le ménage…</p>

        <p className="text-center text-sm md:text-2xl font-bold underline textombre">Voici quelques films de leurs duo :</p>

        <div className="flex flex-wrap mt-6">
          <Jaquetteseul image="duo/Trinita.png" altnom="On l'appelle Trinita" className='w-35 md:w-auto ml-2 md:ml-0' />
          <Jaquetteseul image="duo/OnContinue_a_LappelerTrinita.png" altnom="On continue a l'appeler Trinita" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/MaintenantOnLappellePlata.png" altnom="maintenant on l'appelle Plata" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/CulEtChemise.png" altnom="Cul et chemise" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/AttentionLesDegats.png" altnom="Attention les dégâts !" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/DeuxSuper-flics.png" altnom="Deux super-flics" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/Pair&impair.png" altnom="Pair & impair" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/QuandFautYallerFautYaller.png" altnom="Quand il faut y aller, faut y aller" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/SalutLamiAdieuLeTresor.png" altnom="Salut l'ami, adieu le trésor !" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/DieuPardonneMoiPas.png" altnom="Dieu pardonne... moi pas" className="w-35 md:w-auto ml-2" />
          <Jaquetteseul image="duo/DeuxLousticsEnBordee.png" altnom="Deux lostics en bordée" className="w-35 md:w-auto ml-2" />
        </div>

        <div style={{ height: '55vh' }} /> {/* pour permettre le scroll plus bas */}

      </main>
    </>
  );
}
