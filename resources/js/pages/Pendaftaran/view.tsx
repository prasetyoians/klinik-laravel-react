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
} from '@fortawesome/free-solid-svg-icons';
import Select from 'react-select';
import axios from 'axios';
import debounce from 'lodash.debounce';

export default function View({ View, pasien }: any) {
    return (
        <>
            <Head title="Master Pasien" />

            <div className="p-4">
                <p>
                    <strong>Nama Pasien:</strong> {pasien.nama}
                </p>
                <p>
                    <strong>No BPJS:</strong> {pasien.nobpjs}
                </p>
                <p>
                    <strong>Tanggal Daftar:</strong>{' '}
                    {new Date(pasien.tgldaftar).toLocaleDateString()}
                </p>
                <p>
                    <strong>Keluhan:</strong> {pasien.keluhan}
                </p>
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
