import DesertBackground from '../components/DesertBackground';
import Jaquette from "../components/jaquette";


export default function Page() {
  return (
    <>
      <DesertBackground intensity={200} />

      <main className="relative z-10 text-white p-2 md:p-20 min-h-screen">
        <h1 className="text-center text-lg md:text-3xl font-bold drop-shadow-lg mt-20 md:mt-6">👊 Terence hill 👊</h1>
        <p className="mt-1 md:mt-4 text-sm md:text-xl text-center">Notre cowboy irremplaçable</p>

        <div className='border-(--dust) border-5 rounded-4xl bg-(--shadow) mt-3 md:mt-6'>
          <div className='flex w-full flex-col md:flex-row'>
            <div className="md:h-90 md:w-1/2 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/monNomPersonne5.jpg'
                alt="Terence Hill dans mon nom est personne"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
            <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 transition-transform duration-300">
              <p className="md:mt-14 text-sm md:text-2xl textombre">Terence Hill est né le 29 mars 1939 à Venise<br/>Il est le cadet d&apos;une fratrie de trois garçons.
Il a pratiqué différentes activités sportif et lors d’une compétition, le réalisateur Dino Risi lui offre un petit rôle dans son premier film &apos;Vacanze col gangster&apos;.</p>
            </div>
          </div>

          <p className="text-md md:text-2xl textombre underline text-center font-bold ">Voici quelques films sans Bud Spencer :</p>

          <div className='flex w-full flex-col md:flex-row'>

            <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 hover:scale-[1.01] transition-transform duration-300">
              <Jaquette image="LaGrossePagaille.png" nom="La grosse pagaille" />
              <Jaquette image="MonNomEstPersonne.png" nom="Mon nom est personne" />
            </div>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/monNomPersonne7.jpg'
                alt="Terence Hill dans mon nom est personne"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto  border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
          </div>

          <div className='flex w-full flex-col md:flex-row'>
            <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 hover:scale-[1.01] transition-transform duration-300">
              <Jaquette image="UnGeniDeuxAssocieUneCloche.png" nom="Un génie, deux associés, une cloche" />
              <Jaquette image="UnDroleDeFlic.png" nom="Un drole de flic" />
            </div>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/monNomPersonne10.jpg'
                alt="Terence Hill dans mon nom est personne"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
          </div>

          <div className='flex w-full flex-col md:flex-row'>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/UnGenieDeuxCloche.jpg'
                alt="Terence Hill dans un génie, deux associé, une cloche"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/UnGenieDeuxCloche3.jpg'
                alt="Terence Hill dans un génie, deux associé, une cloche"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
          </div>

          <div className='flex w-full flex-col md:flex-row'>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/UnGenieDeuxCloche5.jpg'
                alt="Terence Hill dans un génie, deux associé, une cloche"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
            <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
              <img
                src='/nextjs/assets/terence/UnGenieDeuxCloche9.jpg'
                alt="Terence Hill dans un génie, deux associé, une cloche"
                loading="lazy"
                className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
              />
            </div>
          </div>

        </div>

        <div style={{ height: '20vh' }} /> {/* pour permettre le scroll plus bas */}
      </main>
    </>
  );
}
