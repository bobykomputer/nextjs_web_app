import DesertBackground from '../components/DesertBackground';

export default function Page() {
  return (
    <>
      <DesertBackground intensity={200} />

      <main className="relative z-10 text-white p-20 min-h-screen">
        <div className="bg-(--shadow) h-100 w-250 p-5 mt-10 border-(--dust) border-5 rounded-4xl">
        <h1 className="text-6xl font-bold drop-shadow-lg">Contact !</h1>
        <p className="mt-4 text-2xl textombre">Ce site est un projet personnel réalisé uniquement dans le cadre d’un portfolio.
<br/>Les images et noms présentés appartiennent à leurs ayants droit respectifs.
<br/>Aucune utilisation commerciale n’est faite. Pour toute demande de retrait : contact@example.com</p>
        </div>

        <div style={{ height: '200vh' }} /> {/* pour permettre le scroll et tester */}
      </main>
    </>
  );
}
