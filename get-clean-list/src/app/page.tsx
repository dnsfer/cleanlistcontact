import Image from "next/image";

export default function Home() {
      return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Logo + Branding */}
      <h1 className="text-4xl font-bold text-blue-700 mb-2">Get Clean List</h1>
      <p className="text-gray-600 mb-8">Sua base de contatos limpa, pronta para escalar.</p>

      {/* Upload Box */}
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md flex flex-col items-center">
        <input
          type="file"
          accept=".csv,.xlsx"
          className="mb-4 border border-gray-300 rounded-lg p-2 w-full"
        />

        <button className="bg-blue-600 text-white px-6 py-2 rounded-xl shadow hover:bg-blue-700 transition">
          Limpar Lista
        </button>
      </div>

      {/* Footer */}
      <p className="text-sm text-gray-400 mt-6">Powered by Getbots</p>
    </main>
  );
}
