import React from 'react';
import MainLayout from '../Layout/MainLayout';

const Home = () => {
  return (
    <MainLayout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-full max-w-3xl bg-gradient-to-br from-white/90 to-white shadow-lg rounded-2xl p-6 sm:p-8 transform transition hover:scale-[1.01]">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-indigo-200 shadow-xl">
                <img src="src/assets/foto.jpeg" alt="Foto Anda" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 right-0 bg-indigo-600 text-white text-xs px-2 py-1 rounded-md shadow">Mahasiswa</div>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Biodata</h2>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-24 text-sm text-gray-600">Nama</span>
                  <span className="text-gray-800 font-medium">Tryansah Maruli Tua</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-24 text-sm text-gray-600">NPM</span>
                  <span className="text-gray-800 font-medium">51423437</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-24 text-sm text-gray-600">Kelas</span>
                  <span className="text-gray-800 font-medium">3IA23</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
