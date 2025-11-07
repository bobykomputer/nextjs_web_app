import DesertBackground from '../components/DesertBackground';

export default function Page() {
  return (
    <>
      <DesertBackground intensity={200} />

      <main className="relative z-10 text-white p-20 min-h-screen">
        <h1 className="text-6xl font-bold drop-shadow-lg">👊 Terence Style !</h1>
        <p className="mt-4 text-2xl">Défile pour voir l’effet de parallax...</p>

        <div style={{ height: '200vh' }} /> {/* pour permettre le scroll et tester */}
      </main>
    </>
  );
}
