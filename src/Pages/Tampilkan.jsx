import React from 'react';
import MainLayout from '../Layout/MainLayout';
import Tabel from '../Components/Tabel';

const Tampilkan = () => {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4  pl-3 pt-10 text-white">
          Daftar Mahasiswa
        </h2>
        <Tabel />
      </div>
    </MainLayout>
  );
};

export default Tampilkan;