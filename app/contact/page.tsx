import DesertBackground from '../components/DesertBackground';

export default function Page() {
  return (
    <>
      <DesertBackground intensity={200} />

      <main className="relative z-10 text-white p-2 md:p-20 min-h-screen">
        <div className='flex w-full flex-col md:flex-row'>
          <div className="bg-(--shadow) md:w-1/2 md:h-90 w-full h-auto p-5 mt-20 md:mt-10 border-(--dust) border-5 rounded-4xl hover:scale-[1.01] transition-transform duration-300 flex items-center">
            <p className='text-sm md:text-2xl textombre'>Dans le but de faire évoluer mes compétences, j’ai décidé de m’auto former à Next JS. Je voulais pouvoir réaliser un projet afin d&apos;acquérir les bases. Mon idée était de réaliser ce projet qui parle des acteurs qui ont bercé mon enfance. Le contenu de ce site est fait a partir de mes DVD. Ce site n’a pas pour but d’être une biographie ou filmographie.Il m&apos;a permis d&apos;enrichir mes compétences.</p>
          </div>

          <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-0 md:mt-10">
            <img
              src='/nextjs/assets/contact/terenceHill.jpg'
              alt="Terence Hill dans mon nom est personne"
              loading="lazy"
              className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
            />
          </div>
        </div>

        <div className='flex w-full flex-col md:flex-row'>
          <div className="md:w-1/2 md:h-100 w-full h-auto p-5 mt-0 md:mt-5">
            <img
              src='/nextjs/assets/contact/budSpencer.jpg'
              alt="bud spencer dans banana joe"
              loading="lazy"
              className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
            />
          </div>

          <div className="bg-(--shadow) md:w-1/2 md:h-100 w-full h-auto p-5 mt-5 border-(--dust) border-5 rounded-4xl ml-0 md:ml-4 hover:scale-[1.01] transition-transform duration-300  flex items-center">
            <div>
            <h1 className="text-md md:text-5xl font-bold drop-shadow-lg text-center">🤠 À propos du projet</h1>
            <p className="mt-4 text-sm md:text-2xl textombre">Ce site est un projet personnel réalisé uniquement dans le cadre d’un portfolio.
    <br/>Les images et noms présentés appartiennent à leurs ayants droit respectifs.
    <br/>Aucune utilisation commerciale n’est faite.<br/>Ce projet a été conçu comme un exercice de développement front-end avec Next.js.</p>
            </div>
          </div>
        </div>

        
      </main>
    </>
  );
}
