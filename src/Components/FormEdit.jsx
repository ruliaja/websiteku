import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const FormEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    npm: '',
    nama: '',
    kelas: ''
  });

  useEffect(() => {
    fetchDataById();
  }, [id]);

  const fetchDataById = async () => {
    try {
      const response = await fetch(`http://localhost/pweb/backend/read_by_id.php/${id}`);
      const result = await response.json();
      if (result.status === 'success') {
        setFormData(result.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);

      Swal.fire({
        icon: 'error',
        title: 'Gagal!',
        text: 'Tidak dapat mengambil data dari server.'
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost/pweb/backend/update.php/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.status === 'success') {

        Swal.fire({
          icon: 'success',
          title: 'Berhasil!',
          text: 'Data berhasil diperbarui.',
          timer: 1500,
          showConfirmButton: false
        });

        setTimeout(() => {
          navigate('/tampilkan');
        }, 1500);

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Update!',
          text: result.message
        });
      }
    } catch (error) {
      console.error('Error:', error);

      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Terjadi kesalahan koneksi ke server.'
      });
    }
  };

  return (
    <div className="hero pt-10">
      <div className="w-full sm:max-w-md lg:max-w-lg mx-auto bg-white p-4 sm:p-8 rounded-lg shadow-lg border border-gray-200 mt-6 sm:mt-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">Edit Data Mahasiswa</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-gray-700 font-medium mb-1">NPM</label>
            <input
              type="text"
              name="npm"
              value={formData.npm}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Nama</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Kelas</label>
            <input
              type="text"
              name="kelas"
              value={formData.kelas}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />
          </div>

          <div className="space-y-3">
            <button
              type="submit"
              className="w-full bg-yellow-500 text-white font-bold py-2 rounded-lg hover:bg-yellow-600 transition duration-300"
            >
              Update Data
            </button>

            <button
              type="button"
              onClick={() => navigate('/tampilkan')}
              className="w-full bg-gray-200 text-gray-800 font-medium py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Kembali
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default FormEdit;
