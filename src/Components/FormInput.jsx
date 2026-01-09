import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const FormInput = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    npm: '',
    nama: '',
    kelas: ''
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("npm", formData.npm);
    fd.append("nama", formData.nama);
    fd.append("kelas", formData.kelas);

    try {
      await axios.post('http://localhost/pweb/backend/create.php', fd);

      Swal.fire({
        icon: 'success',
        title: 'Berhasil!',
        text: 'Data berhasil ditambahkan.',
        timer: 1500,
        showConfirmButton: false
      });

      // Reset input setelah berhasil
      setFormData({
        npm: '',
        nama: '',
        kelas: ''
      });

    } catch (error) {
      console.error('Error:', error);

      Swal.fire({
        icon: 'error',
        title: 'Gagal!',
        text: 'Terjadi kesalahan saat mengirim data.'
      });
    }
  };

  return (
    <div className="hero pt-5">
    <div className="w-full sm:max-w-md lg:max-w-lg mx-auto bg-white p-4 sm:p-8 rounded-lg shadow-lg border border-gray-200 mt-6 sm:mt-10">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">Input Data Mahasiswa</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-gray-700 font-medium mb-1">NPM</label>
          <input 
            type="text" 
            name="npm"
            value={formData.npm} 
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required 
            placeholder="Masukkan NPM"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Nama</label>
          <input 
            type="text" 
            name="nama"
            value={formData.nama} 
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required 
            placeholder="Masukkan Nama Lengkap"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Kelas</label>
          <input 
            type="text" 
            name="kelas"
            value={formData.kelas} 
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required 
            placeholder="Contoh: 3IA23"
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Simpan Data
        </button>

        <button
          type="button"
          onClick={() => navigate('/tampilkan')}
          className="w-full mt-3 bg-gray-200 text-gray-800 font-medium py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Kembali
        </button>

      </form>
    </div>
    </div>
  );
};

export default FormInput;
