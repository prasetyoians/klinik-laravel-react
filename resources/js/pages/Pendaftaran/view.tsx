import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faPlus,
    faEdit,
    faTrash,
    faEye,
    faInfoCircle,
    faSave,
} from '@fortawesome/free-solid-svg-icons';
import Select from 'react-select';
import axios from 'axios';
import debounce from 'lodash.debounce';
import { useEffect } from 'react';
import pendaftaran from '@/routes/pendaftaran';


export default function View({ View, pasien,pendaftaranId }: any) {
    type FormType = {
        pendaftaran_id: number | null;
        sistole: number | null;
        diastole: number | null;
        hr: number | null;
        rr: number | null;
        temp: number | null;
        tb: number | null;
        bb: number | null;
        lp: number | null;
    };
    const [formVitalSign, setFormVitalSign] = useState<FormType>({
        pendaftaran_id: pendaftaranId,
        sistole: 0,
        diastole: 0,
        hr: 0,
        rr: 0,
        temp: 0,
        tb: 0,
        bb: 0,
        lp: 0,
    });

    const resetFormVitalSign = () => {
        setFormVitalSign({
            pendaftaran_id: null,
            sistole: 0,
            diastole: 0,
            hr: 0,
            rr: 0,
            temp: 0,
            tb: 0,
            bb: 0,
            lp: 0,
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormVitalSign(prev => ({
            ...prev,
            [name]: value === '' ? null : Number(value),
        }));
    };

    const handleSubmitVitalSign = () => {
        setFormVitalSign
        router.post('/storeVitalSign', formVitalSign, {
            onSuccess: () => {
                handleEditVitalSign();
                Swal.fire('Berhasil!', 'Data ditambahkan', 'success');
            },
        });
    };

    const handleEditVitalSign = () => {
        axios.get(`/editVitalSign/${pendaftaranId}`).then(res => {
            const data = res.data;
            setFormVitalSign({
                pendaftaran_id: pendaftaranId,
                sistole: data.sistole,
                diastole: data.diastole,
                hr: data.hr,
                rr: data.rr,
                temp: data.temp,
                tb: data.tb,
                bb: data.bb,
                lp: data.lp,
            });
        });
    };


    useEffect(() => {
        if (pendaftaranId) {
            handleEditVitalSign();
        }
    }, [pendaftaranId]);

    return (
        <>
            <Head title="Master Pasien" />
            <div className="p-4">
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                    <h2 className="mb-4 rounded bg-black px-2 text-lg font-semibold text-white">
                        Informasi Pasien
                    </h2>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                                Nama Pasien
                            </span>
                            <span className="font-semibold text-gray-800">
                                {pasien.nama}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                                No BPJS
                            </span>
                            <span className="font-semibold text-gray-800">
                                {pasien.nobpjs}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                                Tanggal Daftar
                            </span>
                            <span className="font-semibold text-gray-800">
                                {new Date(
                                    pasien.tgldaftar,
                                ).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                                Keluhan
                            </span>
                            <span className="font-semibold text-gray-800">
                                {pasien.keluhan}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-4">
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                    <h2 className="mb-4 rounded bg-blue-500 px-2 text-lg font-semibold text-white">
                        Vital Sign
                    </h2>
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-3">
                            <label
                                htmlFor="sistole"
                                className="text-sm text-gray-700"
                            >
                                Sistole
                            </label>
                            <input
                                type="number"
                                id="sistole"
                                name="sistole"
                                value={formVitalSign.sistole  || ''}
                                onChange={handleChange}
                                className="mb-2 w-full rounded border p-1 text-sm"
                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="diastole"
                                className="text-sm text-gray-700"
                            >
                                Diastole
                            </label>
                            <input
                                type="number"
                                id="diastole"
                                name="diastole"
                                value={formVitalSign.diastole || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="hr"
                                className="text-sm text-gray-700"
                            >
                                HR
                            </label>
                            <input
                                type="number"
                                id="hr"
                                name="hr"
                                value={formVitalSign.hr || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="rr"
                                className="text-sm text-gray-700"
                            >
                                RR
                            </label>
                            <input
                                type="number"
                                id="rr"
                                name="rr"
                                value={formVitalSign.rr || ''}  
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-3">
                            <label
                                htmlFor="temp"
                                className="text-sm text-gray-700"
                            >
                                Temp
                            </label>
                            <input
                                type="number"
                                id="temp"
                                name="temp"
                                value={formVitalSign.temp || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="tb"
                                className="text-sm text-gray-700"
                            >
                                TB
                            </label>
                            <input
                                type="number"
                                id="tb"
                                name="tb"
                                value={formVitalSign.tb || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="bb"
                                className="text-sm text-gray-700"
                            >
                                BB
                            </label>
                            <input
                                type="number"
                                id="bb"
                                name="bb"
                                value={formVitalSign.bb || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                        <div className="col-span-3">
                            <label
                                htmlFor="lp"
                                className="text-sm text-gray-700"
                            >
                                LP
                            </label>
                            <input
                                type="number"
                                id="lp"
                                name="lp"
                                
                                value={formVitalSign.lp || ''}
                                className="mb-2 w-full rounded border p-1 text-sm"
                                onChange={handleChange}

                            />
                        </div>
                    </div>
                    <div className="mt-2 grid grid-cols-12">
                        <div className="col-span-12 flex justify-end gap-4">
                            <button
                                className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-600"
                                onClick={handleSubmitVitalSign}
                            >
                                <FontAwesomeIcon icon={faSave} /> Simpan
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

View.layout = {
    breadcrumbs: [
        {
            title: 'View',
            href: '/View',
        },
    ],
};
