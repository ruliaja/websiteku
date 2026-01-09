import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Import SweetAlert2

const Tabel = () => {
  const [dataMahasiswa, setDataMahasiswa] = useState([]);
  const [pressedId, setPressedId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost/pweb/backend/read.php');
      const result = await response.json();
      if (result.status === 'success') {
        setDataMahasiswa(result.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // --- LOGIKA DELETE ---
  const handleDelete = async (id) => {
    // Konfirmasi hapus dengan Swal
    const confirm = await Swal.fire({
      title: 'Yakin ingin menghapus?',
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    });

    if (!confirm.isConfirmed) return;

    try {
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
        fetchData();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menghapus!',
          text: result.message,
        });
      }
    } catch (error) {
      console.error('Error deleting:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Gagal terhubung ke server.',
      });
    }
  };

  return (
    <div className="overflow-x-auto mt-6">
      <table className="responsive-table min-w-full bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left font-semibold">No</th>
            <th className="py-3 px-4 text-left font-semibold">NPM</th>
            <th className="py-3 px-4 text-left font-semibold">Nama</th>
            <th className="py-3 px-4 text-left font-semibold">Kelas</th>
            <th className="py-3 px-4 text-center font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {dataMahasiswa.length > 0 ? (
            dataMahasiswa.map((mhs, index) => (
              <tr
                key={mhs.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/view/${mhs.id}`)}
                onMouseDown={() => setPressedId(mhs.id)}
                onMouseUp={() => setPressedId(null)}
                onMouseLeave={() => setPressedId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPressedId(mhs.id);
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setPressedId(null);
                    navigate(`/view/${mhs.id}`);
                  }
                }}
                className={`transform transition duration-150 cursor-pointer hover:bg-blue-100 hover:shadow-sm focus:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-200 ${pressedId === mhs.id ? 'shadow-md scale-95 bg-blue-100 border-l-4 border-blue-300' : ''}`}
              >
                <td data-label="No" className="py-3 px-4 font-bold text-black">{index + 1}</td>
                <td data-label="NPM" className="py-3 px-4 font-mono text-blue-600">{mhs.npm}</td>
                <td data-label="Nama" className="py-3 px-4 font-medium text-gray-800">{mhs.nama}</td>
                <td data-label="Kelas" className="py-3 px-4 text-gray-600">{mhs.kelas}</td>

                <td data-label="Aksi" className="py-3 px-4 text-center">
                  <div className="responsive-actions flex items-center justify-center sm:space-x-2">
                    <Link 
                      to={`/edit/${mhs.id}`} 
                      onClick={(e) => e.stopPropagation()}
                      className="btn bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition w-full sm:w-auto text-center"
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDelete(mhs.id); }}
                      className="btn bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition w-full sm:w-auto"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="py-8 text-center text-gray-500 italic">
                Belum ada data mahasiswa.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Tabel;
