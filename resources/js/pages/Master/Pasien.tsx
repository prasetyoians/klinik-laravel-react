import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

export default function Pasien({ pasien, filters }: any) {
    const [showModal, setShowModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const [form, setForm] = useState({
        nama: '',
        nik: '',
        nobpjs: '',
        alamat: '',
        no_telp: '',
    });

    // ================= SUBMIT =================
    const handleSubmit = () => {
        if (!isEdit) {
            router.post('/pasien', form, {
                onSuccess: () => {
                    resetForm();
                    Swal.fire('Berhasil!', 'Data ditambahkan', 'success');
                },
            });
        } else {
            router.put(`/pasien/${selectedId}`, form, {
                onSuccess: () => {
                    resetForm();
                    Swal.fire('Berhasil!', 'Data diupdate', 'success');
                },
            });
        }
    };

    const resetForm = () => {
        setShowModal(false);
        setIsEdit(false);
        setSelectedId(null);
        setForm({ nama: '',nik:'',nobpjs:'', alamat: '', no_telp: '' });
    };

    // ================= EDIT =================
    const handleEdit = (data: any) => {
        setForm({
            nama: data.nama,
            nik: data.nik,
            nobpjs: data.nobpjs,
            alamat: data.alamat,
            no_telp: data.no_telp,
        });
        setSelectedId(data.id);
        setIsEdit(true);
        setShowModal(true);
    };

    // ================= DELETE =================
    const handleDelete = (id: number) => {
        Swal.fire({
            title: 'Yakin?',
            text: 'Data akan dihapus',
            icon: 'warning',
            showCancelButton: true,
        }).then((res) => {
            if (res.isConfirmed) {
                router.delete(`/pasien/${id}`);
            }
        });
    };

    // ================= SEARCH =================
    const handleSearch = (e: any) => {
        router.get(
            '/pasien',
            {
                search: e.target.value,
                perPage: pasien.per_page,
                page: 1,
            },
            { preserveState: true, replace: true }
        );
    };

    // ================= PAGINATION =================
    const currentPage = pasien.current_page;
    const lastPage = pasien.last_page;

    const generatePages = () => {
        const pages: (number | string)[] = [];

        for (let i = 1; i <= lastPage; i++) {
            if (
                i === 1 ||
                i === lastPage ||
                (i >= currentPage - 2 && i <= currentPage + 2)
            ) {
                pages.push(i);
            } else if (i === currentPage - 3 || i === currentPage + 3) {
                pages.push('...');
            }
        }

        return pages;
    };

    return (
        <>
            {/* ================= MODAL ================= */}
            {showModal && (
                <div
                    onClick={() => setShowModal(false)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg max-h-[90vh] overflow-y-auto"
                    >
                        <h2 className="mb-4 text-lg font-bold">
                            {isEdit ? 'Edit Pasien' : 'Tambah Pasien'}
                        </h2>

                        <div className='grid grid-cols-12 gap-4'>
                            <div className='col-span-6'>
                                <label className='text-gray-700 text-sm'>Nama</label>
                                <input
                                    className="mb-2 w-full border px-3 py-2 rounded"
                                    placeholder="Nama"
                                    value={form.nama}
                                    onChange={(e) =>
                                        setForm({ ...form, nama: e.target.value })
                                    }
                                />
                            </div>
                            <div className='col-span-6'>
                                <label className='text-gray-700 text-sm'>NIK</label>
                                <input
                                    className="mb-2 w-full border px-3 py-2 rounded"
                                    placeholder="NIK"
                                    value={form.nik}
                                    onChange={(e) =>
                                        setForm({ ...form, nik: e.target.value })
                                    }
                                />
                            </div>
                        </div>
                        
                        <div className='grid grid-cols-12 gap-4'>
                            <div className='col-span-6'>
                                <label className='text-gray-700 text-sm'>No. BPJS</label>
                                <input
                                    className="mb-2 w-full border px-3 py-2 rounded"
                                    placeholder="No Bpjs"
                                    value={form.nobpjs}
                                    onChange={(e) =>
                                        setForm({ ...form, nobpjs: e.target.value })
                                    }
                                />
                            </div>
                            <div className='col-span-6'>
                                <label className='text-gray-700 text-sm'>No Telp</label>
                                <input
                                    className="mb-2 w-full border px-3 py-2"
                                    placeholder="No Telp"
                                    value={form.no_telp}
                                    onChange={(e) =>
                                        setForm({ ...form, no_telp: e.target.value })
                                    }
                                />
                            </div>
                        </div>
                        
                        <div className='grid grid-cols-12'>
                            <div className='col-span-12'>
                                <label className='text-gray-700 text-sm'>Alamat</label>
                                <textarea
                                    className="mb-2 w-full border px-3 py-2 rounded"
                                    placeholder="Alamat"
                                    value={form.alamat}
                                    onChange={(e) =>
                                        setForm({ ...form, alamat: e.target.value })
                                    }
                                />
                            </div>
                        </div>
                        
                        

                        <div className="mt-4 flex justify-end gap-2">
                            <button
                                onClick={() => setShowModal(false)}
                                className="bg-gray-300 px-4 py-2"
                            >
                                Batal
                            </button>
                            <button
                                className="bg-blue-500 px-4 py-2 text-white"
                                onClick={handleSubmit}
                            >
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Head title="Master Pasien" />

            <div className="p-5 text-xs">
                {/* ================= HEADER ================= */}
                <div className="mb-4 flex items-center justify-between">
                    <div className='flex items-center-justify-between'>
                        <label className='text-gray-500 mt-1 mr-2'>Show: </label>
                        <select
                            value={pasien.per_page}
                            onChange={(e) =>
                                router.get('/pasien', {
                                    perPage: e.target.value,
                                    search: filters.search,
                                    page: 1,
                                })
                            }
                            className="border px-2 py-1"
                        >
                            {[5, 10, 20, 50].map((n) => (
                                <option key={n} value={n}>
                                    {n}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-2">
                        <input
                            defaultValue={filters.search}
                            onChange={handleSearch}
                            placeholder="Cari..."
                            className="border px-3 py-2"
                        />
                        <button
                            onClick={() => {
                                setIsEdit(false); // ⬅️ penting
                                setSelectedId(null); // ⬅️ reset id
                                setForm({
                                    nama: '',
                                    alamat: '',
                                    no_telp: '',
                                    nobpjs: '',
                                    nik: '',
                                }); // ⬅️ kosongin form
                                setShowModal(true);
                            }}
                            className="rounded bg-blue-500 px-4 py-2 text-white"
                        >
                            <FontAwesomeIcon icon={faPlus} /> Tambah
                        </button>
                    </div>
                </div>

                {/* ================= TABLE ================= */}
                <div className="overflow-hidden rounded-lg border border-gray-300">
                    <table className="w-full border border-gray-300">
                        <thead className="bg-indigo-600 text-white">
                            <tr >
                                <th className="border px-4 py-2">Nama</th>
                                <th className="border px-4 py-2">NIK</th>
                                <th className="border px-4 py-2">NOBPJS</th>
                                <th className="border px-4 py-2">Alamat</th>
                                <th className="border px-4 py-2">No Telp</th>
                                <th className="border px-4 py-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pasien.data.map((p: any) => (
                                <tr key={p.id}>
                                    <td className="border px-4 py-2">{p.nama}</td>
                                    <td className="border px-4 py-2">{p.nik}</td>
                                    <td className="border px-4 py-2">{p.nobpjs}</td>
                                    <td className="border px-4 py-2">{p.alamat}</td>
                                    <td className="border px-4 py-2">{p.no_telp}</td>
                                    <td className="border px-4 py-2">
                                        <button
                                            onClick={() => handleEdit(p)}
                                            className="mr-2 bg-yellow-500 px-3 py-1 text-white rounded"
                                        >
                                            <FontAwesomeIcon icon={faEdit} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="bg-red-500 px-3 py-1 text-white rounded"
                                        >
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ================= PAGINATION ================= */}
                <div className="mt-4 flex gap-1">
                    <button
                        disabled={!pasien.prev_page_url}
                        onClick={() =>
                            router.get(pasien.prev_page_url, {}, { preserveState: true })
                        }
                        className="border px-3 py-1 disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {generatePages().map((page, i) =>
                        page === '...' ? (
                            <span key={i} className="px-2">...</span>
                        ) : (
                            <button
                                key={i}
                                onClick={() =>
                                    router.get('/pasien', {
                                        page,
                                        search: filters.search,
                                        perPage: pasien.per_page,
                                    })
                                }
                                className={`px-3 py-1 border ${
                                    currentPage === page
                                        ? 'bg-blue-500 text-white'
                                        : ''
                                }`}
                            >
                                {page}
                            </button>
                        )
                    )}

                    <button
                        disabled={!pasien.next_page_url}
                        onClick={() =>
                            router.get(pasien.next_page_url, {}, { preserveState: true })
                        }
                        className="border px-3 py-1 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
}

Pasien.layout = {
    breadcrumbs: [
        {
            title: 'Master Pasien',
            href: '/pasien',
        },
    ],
};