export default function HerramientasPage() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">
        Herramientas Gratuitas
      </h1>
      <p className="text-lg text-slate-600 mb-8">
        Calculadoras de ISR, IVA, y utilidades para atraer tráfico a nuestro ecosistema.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
          <span className="material-symbols-rounded text-indigo-500 text-3xl mb-2">calculate</span>
          <h3 className="text-xl font-semibold">Calculadora de ISR</h3>
        </div>
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
          <span className="material-symbols-rounded text-emerald-500 text-3xl mb-2">receipt_long</span>
          <h3 className="text-xl font-semibold">Validador de RFC</h3>
        </div>
      </div>
    </main>
  );
}