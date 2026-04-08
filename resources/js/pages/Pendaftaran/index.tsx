import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from '@inertiajs/react'
import {
    faPlus,
    faEdit,
    faTrash,
    faEye,
    faInfoCircle,
} from '@fortawesome/free-solid-svg-icons';
import Select from 'react-select';
import axios from 'axios';
import debounce from 'lodash.debounce';

export default function Pendaftaran({ pendaftaran, filters }: any) {
    const [showModal, setShowModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [options, setOptions] = useState<OptionType[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchPasien = async (search = '') => {
        setLoading(true);

        try {
            const res = await axios.get('/pendaftaran/selectpasien', {
                params: { search },
            });

            const formatted = res.data.map((p: any) => ({
                value: p.id,
                label: `${p.nama} | ${p.nik} | ${p.nobpjs}`,
            }));

            setOptions(formatted);
        } catch (err) {
            console.error(err);
        }

        setLoading(false);
    };

    const debouncedSearch = debounce((value) => {
        fetchPasien(value);
    }, 400);

    function getNowDateTime() {
        const now = new Date();

        const pad = (n: number) => n.toString().padStart(2, '0');

        const year = now.getFullYear();
        const month = pad(now.getMonth() + 1);
        const day = pad(now.getDate());
        const hours = pad(now.getHours());
        const minutes = pad(now.getMinutes());

        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    function getNowDate() {
        const now = new Date();

        const pad = (n: number) => n.toString().padStart(2, '0');

        const year = now.getFullYear();
        const month = pad(now.getMonth() + 1);
        const day = pad(now.getDate());
        const hours = pad(now.getHours());
        const minutes = pad(now.getMinutes());

        return `${year}-${month}-${day}`;
    }

    function formatDateTime(value: string) {
        const date = new Date(value);

        const pad = (n: number) => n.toString().padStart(2, '0');

        const day = pad(date.getDate());
        const month = pad(date.getMonth() + 1);
        const year = date.getFullYear();
        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
        const seconds = pad(date.getSeconds());

        return `${day}-${month}-${year} ${hours}:${minutes}`;
    }

    const [form, setForm] = useState<FormType>({
        pasien_id: null,
        tgldaftar: '',
        keluhan: '',
        keterangan: '',
    });

    // ================= SUBMIT =================
    const handleSubmit = () => {
        if (!isEdit) {
            router.post('/pendaftaran', form, {
                onSuccess: () => {
                    resetForm();
                    Swal.fire('Berhasil!', 'Data ditambahkan', 'success');
                },
            });
        } else {
            router.put(`/pendaftaran/${selectedId}`, form, {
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
        setForm({
            pasien_id: null,
            tgldaftar: '',
            keterangan: '',
            keluhan: '',
        });
    };

    type OptionType = {
        value: number;
        label: string;
    };
    type FormType = {
        pasien_id: number | null;
        tgldaftar: string;
        keluhan: string;
        keterangan: string;
    };

    type PendaftaranType = {
        id: number;
        pasien_id: number;
        nama: string;
        nik: string;
        nobpjs: string;
        tgldaftar: string;
        keluhan: string;
        keterangan: string;
    };

    // ================= EDIT =================
    const handleEdit = async (id: number) => {
        try {
            const res = await axios.get<PendaftaranType>(`/pendaftaran/${id}`);
            const data = res.data;

            // inject option supaya select langsung keisi
            const selectedOption: OptionType = {
                value: data.pasien_id,
                label: `${data.nama} | ${data.nik} | ${data.nobpjs}`,
            };

            setOptions((prev) => {
                const exists = prev.find((opt) => opt.value === data.pasien_id);
                return exists ? prev : [selectedOption, ...prev];
            });

            setForm({
                pasien_id: data.pasien_id,
                tgldaftar: data.tgldaftar,
                keluhan: data.keluhan,
                keterangan: data.keterangan,
            });

            setSelectedId(data.id);
            setIsEdit(true);
            setShowModal(true);
        } catch (err) {
            console.error(err);
            Swal.fire('Error', 'Gagal ambil data', 'error');
        }
    };

    // ================= DELETE =================
    const handleDelete = (id: number) => {
        Swal.fire({
            title: 'Yakin?',
            text: 'Pendaftaran akan dihapus',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/pendaftaran/${id}`, {
                    onSuccess: () => {
                        Swal.fire(
                            'Berhasil!',
                            'Data berhasil dihapus',
                            'success',
                        );
                    },
                    onError: () => {
                        Swal.fire('Error!', 'Gagal menghapus data', 'error');
                    },
                });
            }
        });
    };

    // ================= SEARCH =================
    const handleSearch = (e: any) => {
        router.get(
            '/pendaftaran',
            {
                search: e.target.value,
                perPage: pendaftaran.per_page,
                page: 1,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleTglDaftarSearch = (e: any) => {
        router.get(
            '/pendaftaran',
            {
                tgldaftar: e.target.value,
                perPage: pendaftaran.per_page,
                page: 1,
            },
            { preserveState: true, replace: true },
        );
    };

    // ================= PAGINATION =================
    const currentPage = pendaftaran.current_page;
    const lastPage = pendaftaran.last_page;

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
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-lg"
                    >
                        <h2 className="mb-4 text-lg font-bold">
                            {isEdit ? 'Edit Pendaftaran' : 'Tambah Pendaftaran'}
                        </h2>

                        <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-6">
                                <label className="text-sm text-gray-700">
                                    Pasien
                                </label>
                                <Select
                                    options={options}
                                    value={
                                        options.find(
                                            (opt) =>
                                                opt.value === form.pasien_id,
                                        ) || null
                                    }
                                    isLoading={loading}
                                    placeholder="Cari pasien..."
                                    onInputChange={(value) => {
                                        debouncedSearch(value);
                                    }}
                                    onChange={(selected: OptionType | null) =>
                                        setForm({
                                            ...form,
                                            pasien_id: selected?.value || null,
                                        })
                                    }
                                />
                            </div>
                            <div className="col-span-6">
                                <label className="text-sm text-gray-700">
                                    Tgl. Daftar
                                </label>
                                <input
                                    className="mb-2 w-full rounded border px-3 py-2"
                                    type="datetime-local"
                                    value={form.tgldaftar || getNowDateTime()}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            tgldaftar: e.target.value,
                                        })
                                    }
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-12">
                            <div className="col-span-12">
                                <label className="text-sm text-gray-700">
                                    Keluhan
                                </label>
                                <textarea
                                    className="mb-2 w-full rounded border px-3 py-2"
                                    placeholder="Keluhan..."
                                    value={form.keluhan}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            keluhan: e.target.value,
                                        })
                                    }
                                />
                            </div>
                            <div className="col-span-12">
                                <label className="text-sm text-gray-700">
                                    Keterangan
                                </label>
                                <textarea
                                    className="mb-2 w-full rounded border px-3 py-2"
                                    placeholder="Keterangan..."
                                    value={form.keterangan}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            keterangan: e.target.value,
                                        })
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
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-3">
                        <label htmlFor="tgldaftarsearch">Tgl Daftar</label>
                        <br />
                        <input
                            type="date"
                            className="border px-3 py-2"
                            onChange={handleTglDaftarSearch}
                            defaultValue={getNowDate()}
                        />
                    </div>
                </div>
                <br />
                <div className="mb-4 flex items-center justify-between">
                    <div className="items-center-justify-between flex">
                        <label className="mt-1 mr-2 text-gray-500">
                            Show:{' '}
                        </label>
                        <select
                            value={pendaftaran.per_page}
                            onChange={(e) =>
                                router.get('/pendaftaran', {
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
                                setIsEdit(false);
                                setSelectedId(null);
                                setForm({
                                    pasien_id: null,
                                    keluhan: '',
                                    keterangan: '',
                                    tgldaftar: getNowDateTime(),
                                });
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
                            <tr>
                                <th className="border px-4 py-2">Tgl Daftar</th>
                                <th className="border px-4 py-2">
                                    Nama Pasien
                                </th>
                                <th className="border px-4 py-2">Keluhan</th>
                                <th className="border px-4 py-2">Keterangan</th>
                                <th className="border px-4 py-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendaftaran.data.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="py-4 text-center text-2xs text-gray-500"
                                    >
                                       <FontAwesomeIcon icon={faInfoCircle} />
                                        <i>Belum ada data</i>
                                    </td>
                                </tr>
                            ) : (
                                pendaftaran.data.map((p: any) => (
                                    <tr key={p.id}>
                                        <td className="border px-4 py-2">
                                            {formatDateTime(p.tgldaftar)}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {p.nama}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {p.keluhan}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {p.keterangan}
                                        </td>
                                        <td className="border px-4 py-2">
                                            <Link
                                                href={`/view/${p.id}`}
                                                className="mr-2 rounded bg-cyan-500 px-3 py-1 text-white"
                                            >
                                                <FontAwesomeIcon icon={faEye} />
                                            </Link>
                                            <button
                                                onClick={() => handleEdit(p.id)}
                                                className="mr-2 rounded bg-yellow-500 px-3 py-1 text-white"
                                            >
                                                <FontAwesomeIcon
                                                    icon={faEdit}
                                                />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleDelete(p.id)
                                                }
                                                className="rounded bg-red-500 px-3 py-1 text-white"
                                            >
                                                <FontAwesomeIcon
                                                    icon={faTrash}
                                                />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ================= PAGINATION ================= */}
                <div className="mt-4 flex gap-1">
                    <button
                        disabled={!pendaftaran.prev_page_url}
                        onClick={() =>
                            router.get(
                                pendaftaran.prev_page_url,
                                {},
                                { preserveState: true },
                            )
                        }
                        className="border px-3 py-1 disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {generatePages().map((page, i) =>
                        page === '...' ? (
                            <span key={i} className="px-2">
                                ...
                            </span>
                        ) : (
                            <button
                                key={i}
                                onClick={() =>
                                    router.get('/pendaftaran', {
                                        page,
                                        search: filters.search,
                                        perPage: pendaftaran.per_page,
                                    })
                                }
                                className={`border px-3 py-1 ${
                                    currentPage === page
                                        ? 'bg-blue-500 text-white'
                                        : ''
                                }`}
                            >
                                {page}
                            </button>
                        ),
                    )}

                    <button
                        disabled={!pendaftaran.next_page_url}
                        onClick={() =>
                            router.get(
                                pendaftaran.next_page_url,
                                {},
                                { preserveState: true },
                            )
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

Pendaftaran.layout = {
    breadcrumbs: [
        {
            title: 'Pendaftaran',
            href: '/pendaftaran',
        },
    ],
};
