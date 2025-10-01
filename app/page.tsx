
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-white">
          <h1 className="text-5x7 font-bold md-4">Meu portifolio online!</h1>
          <p className="text-x1 mb-8">
            Meu primeiro deploy com Next.js e Vercel
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur rounded-lg p-8">
        <h2 className="text-2x1 font-semibold mb-4">
          Sobre mim
        </h2>
        <p className="text-lg">
          Desenvolvedora web Full Stack
        </p>
        </div>
        <div>
          <p>
            Esse site esta rodando: {process.env.ENV}
          </p>
      </div>
    </div>
    </main>
  );
}
