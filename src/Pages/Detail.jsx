import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import MainLayout from '../Layout/MainLayout';
import Swal from 'sweetalert2';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchDataById();
  }, [id]);

  const fetchDataById = async () => {
    try {
      const response = await fetch(`http://localhost/pweb/backend/read_by_id.php/${id}`);
      const result = await response.json();

      if (result.status === 'success') {
        setData(result.data);
      } else {
        Swal.fire({ icon: 'error', title: 'Gagal', text: result.message || 'Data tidak ditemukan.' });
      }
    } catch (error) {
      console.error('Error fetching data by id:', error);
      Swal.fire({ icon: 'error', title: 'Error', text: 'Tidak dapat mengambil data dari server.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirm = await Swal.fire({
      title: 'Yakin ingin menghapus?',
      text: 'Data yang dihapus tidak bisa dikembalikan!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    });

    if (!confirm.isConfirmed) return;

    try {
      setIsDeleting(true);
      const response = await fetch(`http://localhost/pweb/backend/delete.php/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.status === 'success') {
        Swal.fire({
          icon: 'success',
          title: 'Berhasil!',
          text: 'Data berhasil dihapus.',
          timer: 1500,
          showConfirmButton: false
        });
        setTimeout(() => navigate('/tampilkan'), 700);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menghapus!',
          text: result.message || 'Gagal menghapus data.'
        });
      }
    } catch (error) {
      console.error('Error deleting:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Gagal terhubung ke server.'
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <MainLayout>
<div className="w-full sm:max-w-md lg:max-w-lg mx-auto bg-white p-4 sm:p-8 rounded-lg shadow-lg border border-gray-200 mt-6 sm:mt-10">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">Detail Mahasiswa</h2>

        {loading ? (
          <p className="text-center text-gray-500">Memuat...</p>
        ) : data ? (
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">NPM</label>
              <div className="w-full border border-gray-300 px-3 py-2 rounded-lg bg-gray-50">{data.npm}</div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Nama</label>
              <div className="w-full border border-gray-300 px-3 py-2 rounded-lg bg-gray-50">{data.nama}</div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Kelas</label>
              <div className="w-full border border-gray-300 px-3 py-2 rounded-lg bg-gray-50">{data.kelas}</div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition disabled:opacity-50"
              >
                {isDeleting ? 'Menghapus...' : 'Hapus'}
              </button>
              <Link to={`/edit/${id}`} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">Edit</Link>
              <Link to="/tampilkan" className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition">Kembali</Link>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">Data tidak tersedia.</p>
        )}
      </div>
    </MainLayout>
  );
};

export default Detail;
