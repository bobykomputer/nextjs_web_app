import DesertBackground from '../components/DesertBackground';
import Jaquette from "../components/jaquette";


export default function Page() {

  return (
    <>
      <DesertBackground intensity={200} />

      <main className="relative z-10 text-white p-2 md:p-20 min-h-screen">
        <h1 className="text-center text-lg md:text-3xl font-bold drop-shadow-lg mt-20 md:mt-6">👊 Bud Spencer 👊</h1>
                <p className="mt-1 md:mt-4 text-sm md:text-xl text-center">Notre boxeur irremplaçable</p>
        
                <div className='border-(--dust) border-5 rounded-4xl bg-(--shadow) mt-6'>
                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:h-90 md:w-1/2 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/BananaJoe14.jpg'
                        alt="bud spencer dans banana joe"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 transition-transform duration-300">
                      <p className="md:mt-14 text-sm md:text-2xl textombre">Bud Spencer est né le 31 octobre 1929 a Naples et mort le 27 juin 2016 à Rome.
Du fait de ses qualités athlétiques, il débute dans les studio romains de Cinecità.
En 1960, il épouse Maria Amato, la fille d&apos;un producteur de cinéma, avec laquelle il a trois enfants.</p>
                    </div>
                  </div>

                  <p className="text-md md:text-2xl textombre underline text-center">Voici quelques films sans Terence Hill :</p>
        

                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 hover:scale-[1.01] transition-transform duration-300">
                      <Jaquette image="bud/Aladdin.png" nom="Aladdin" />
                      <Jaquette image="bud/BananaJoe.png" nom="Banana Joe" />
                    </div>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/BananaJoe2.jpg'
                        alt="bud spencer dans banana joe"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                  </div>
        
                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:w-1/2 md:h-80 w-full h-auto p-5 border-(--dust) ml-4 hover:scale-[1.01] transition-transform duration-300">
                      <Jaquette image="bud/Sheriff.png" nom="Sheriff et les extra-terrestres" />
                      <Jaquette image="bud/LesAngesCognentDur.png" nom="Les anges aussi cognent dur" />
                    </div>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/BananaJoe7.jpg'
                        alt="bud spencer dans banana joe"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                  </div>
        
                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/BananaJoe10.jpg'
                        alt="bud spencer dans banana joe"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/Sherif10.jpg'
                        alt="bud spencer dans Sheriff et les extra-terrestres"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                  </div>

                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/Sherif9.jpg'
                        alt="bud spencer dans Sheriff et les extra-terrestres"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/Sherif14.jpg'
                        alt="bud spencer dans Sheriff et les extra-terrestres"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                  </div>

                  <div className='flex w-full flex-col md:flex-row'>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/Sherif4.jpg'
                        alt="bud spencer dans Sheriff et les extra-terrestres"
                        loading="lazy"
                        className="md:w-auto md:h-80 w-full h-auto m-auto border-(--dust) border-5 rounded-4xl hover:scale-[1.1] transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-1/2 md:h-90 w-full h-auto p-5 mt-3">
                      <img
                        src='/nextjs/assets/bud/Sherif11.jpg'
                        alt="bud spencer dans Sheriff et les extra-terrestres"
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
