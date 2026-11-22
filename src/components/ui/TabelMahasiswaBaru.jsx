// src/components/ui/TabelMahasiswaBaru.jsx
import React, { useState } from 'react';

// ============================================================
// 📊 DATA DUMMY MAHASISWA BARU PER TAHUN (LENGKAP SEMUA FAKULTAS)
// ============================================================
const initialDataMahasiswa = [
    {
        id: 'univ',
        title: 'Universitas Ibn Khaldun',
        isUniv: true,
        years: {
            2022: { value: 1555, percent: null },
            2023: { value: 1955, percent: 126, isDown: false },
            2024: { value: 3105, percent: 159, isDown: false },
            2025: { value: 3715, percent: 120, isDown: false },
            2026: { value: 2141, percent: 58, isDown: true },
        },
        children: [
            // 1. FKIP
            {
                id: 'fkip',
                title: 'Fakultas Keguruan dan Ilmu Pendidikan',
                isFaculty: true,
                years: {
                    2022: { value: 96, percent: null },
                    2023: { value: 417, percent: 434, isDown: false },
                    2024: { value: 1509, percent: 362, isDown: false },
                    2025: { value: 2136, percent: 142, isDown: false },
                    2026: { value: 696, percent: 33, isDown: true },
                },
                children: [
                    { id: 'fkip-1', title: 'S1 - Pendidikan Vokasional Desain Fashion', years: { 2022: { value: 6, percent: null }, 2023: { value: 22, percent: 367, isDown: false }, 2024: { value: 23, percent: 105, isDown: false }, 2025: { value: 23, percent: 100, isDown: false }, 2026: { value: 26, percent: 113, isDown: false } } },
                    { id: 'fkip-2', title: 'S1 - Pendidikan Matematika', years: { 2022: { value: 0, percent: null }, 2023: { value: 0, percent: null }, 2024: { value: 2, percent: null }, 2025: { value: 23, percent: 1150, isDown: false }, 2026: { value: 5, percent: 22, isDown: true } } },
                    { id: 'fkip-3', title: 'S1 - Teknologi Pendidikan', years: { 2022: { value: 34, percent: null }, 2023: { value: 53, percent: 156, isDown: false }, 2024: { value: 101, percent: 191, isDown: false }, 2025: { value: 69, percent: 68, isDown: true }, 2026: { value: 20, percent: 29, isDown: true } } },
                    { id: 'fkip-4', title: 'S1 - Pendidikan Masyarakat', years: { 2022: { value: 0, percent: null }, 2023: { value: 138, percent: null }, 2024: { value: 20, percent: 14, isDown: true }, 2025: { value: 64, percent: 320, isDown: false }, 2026: { value: 23, percent: 36, isDown: true } } },
                    { id: 'fkip-5', title: 'Prof - Pendidikan Profesi Guru', years: { 2022: { value: 0, percent: null }, 2023: { value: 149, percent: null }, 2024: { value: 1329, percent: 892, isDown: false }, 2025: { value: 1879, percent: 141, isDown: false }, 2026: { value: 566, percent: 30, isDown: true } } },
                    { id: 'fkip-6', title: 'S1 - Pendidikan Bahasa Inggris', years: { 2022: { value: 56, percent: null }, 2023: { value: 55, percent: 98, isDown: true }, 2024: { value: 34, percent: 62, isDown: true }, 2025: { value: 78, percent: 229, isDown: false }, 2026: { value: 56, percent: 72, isDown: true } } },
                ],
            },
            // 2. Hukum
            {
                id: 'hukum',
                title: 'Fakultas Hukum',
                isFaculty: true,
                years: {
                    2022: { value: 80, percent: null },
                    2023: { value: 77, percent: 96, isDown: true },
                    2024: { value: 78, percent: 101, isDown: false },
                    2025: { value: 178, percent: 228, isDown: false },
                    2026: { value: 108, percent: 61, isDown: true },
                },
                children: [
                    { id: 'hukum-1', title: 'S2 - Hukum Bisnis (S2)', years: { 2022: { value: 0, percent: null }, 2023: { value: 0, percent: null }, 2024: { value: 0, percent: null }, 2025: { value: 7, percent: null }, 2026: { value: 5, percent: 71, isDown: true } } },
                    { id: 'hukum-2', title: 'S1 - Ilmu Hukum', years: { 2022: { value: 80, percent: null }, 2023: { value: 77, percent: 96, isDown: true }, 2024: { value: 78, percent: 101, isDown: false }, 2025: { value: 171, percent: 219, isDown: false }, 2026: { value: 103, percent: 60, isDown: true } } },
                ],
            },
            // 3. FEB
            {
                id: 'feb',
                title: 'Fakultas Ekonomi dan Bisnis',
                isFaculty: true,
                years: {
                    2022: { value: 520, percent: null },
                    2023: { value: 580, percent: 111, isDown: false },
                    2024: { value: 620, percent: 106, isDown: false },
                    2025: { value: 710, percent: 114, isDown: false },
                    2026: { value: 450, percent: 63, isDown: true },
                },
                children: [
                    { id: 'feb-1', title: 'S1 - Manajemen', years: { 2022: { value: 200, percent: null }, 2023: { value: 220, percent: 110, isDown: false }, 2024: { value: 250, percent: 113, isDown: false }, 2025: { value: 300, percent: 120, isDown: false }, 2026: { value: 180, percent: 60, isDown: true } } },
                    { id: 'feb-2', title: 'S1 - Akuntansi', years: { 2022: { value: 180, percent: null }, 2023: { value: 200, percent: 111, isDown: false }, 2024: { value: 210, percent: 105, isDown: false }, 2025: { value: 250, percent: 119, isDown: false }, 2026: { value: 150, percent: 60, isDown: true } } },
                    { id: 'feb-3', title: 'S1 - Bisnis Digital', years: { 2022: { value: 80, percent: null }, 2023: { value: 100, percent: 125, isDown: false }, 2024: { value: 120, percent: 120, isDown: false }, 2025: { value: 130, percent: 108, isDown: false }, 2026: { value: 90, percent: 69, isDown: true } } },
                    { id: 'feb-4', title: 'S1 - Perdagangan Internasional', years: { 2022: { value: 60, percent: null }, 2023: { value: 60, percent: 100, isDown: false }, 2024: { value: 40, percent: 66, isDown: true }, 2025: { value: 30, percent: 75, isDown: true }, 2026: { value: 30, percent: 100, isDown: false } } },
                ],
            },
            // 4. FAI
            {
                id: 'fai',
                title: 'Fakultas Agama Islam',
                isFaculty: true,
                years: {
                    2022: { value: 350, percent: null },
                    2023: { value: 400, percent: 114, isDown: false },
                    2024: { value: 450, percent: 112, isDown: false },
                    2025: { value: 520, percent: 115, isDown: false },
                    2026: { value: 310, percent: 59, isDown: true },
                },
                children: [
                    { id: 'fai-1', title: 'S1 - Ekonomi Syariah', years: { 2022: { value: 100, percent: null }, 2023: { value: 120, percent: 120, isDown: false }, 2024: { value: 130, percent: 108, isDown: false }, 2025: { value: 150, percent: 115, isDown: false }, 2026: { value: 90, percent: 60, isDown: true } } },
                    { id: 'fai-2', title: 'S1 - Manajemen Haji Dan Umroh', years: { 2022: { value: 50, percent: null }, 2023: { value: 60, percent: 120, isDown: false }, 2024: { value: 70, percent: 116, isDown: false }, 2025: { value: 80, percent: 114, isDown: false }, 2026: { value: 50, percent: 62, isDown: true } } },
                    { id: 'fai-3', title: 'S1 - Bimbingan Dan Konseling Pendidikan Islam', years: { 2022: { value: 40, percent: null }, 2023: { value: 45, percent: 112, isDown: false }, 2024: { value: 60, percent: 133, isDown: false }, 2025: { value: 70, percent: 116, isDown: false }, 2026: { value: 40, percent: 57, isDown: true } } },
                    { id: 'fai-4', title: 'S1 - Komunikasi Dan Penyiaran Islam', years: { 2022: { value: 60, percent: null }, 2023: { value: 70, percent: 116, isDown: false }, 2024: { value: 80, percent: 114, isDown: false }, 2025: { value: 90, percent: 112, isDown: false }, 2026: { value: 50, percent: 55, isDown: true } } },
                    { id: 'fai-5', title: 'S1 - Hukum Keluarga Islam', years: { 2022: { value: 30, percent: null }, 2023: { value: 35, percent: 116, isDown: false }, 2024: { value: 40, percent: 114, isDown: false }, 2025: { value: 45, percent: 112, isDown: false }, 2026: { value: 25, percent: 55, isDown: true } } },
                    { id: 'fai-6', title: "S1 - Ilmu Al-Qur'an Dan Tafsir", years: { 2022: { value: 20, percent: null }, 2023: { value: 25, percent: 125, isDown: false }, 2024: { value: 30, percent: 120, isDown: false }, 2025: { value: 35, percent: 116, isDown: false }, 2026: { value: 20, percent: 57, isDown: true } } },
                    { id: 'fai-7', title: 'S1 - Pendidikan Agama Islam', years: { 2022: { value: 40, percent: null }, 2023: { value: 35, percent: 87, isDown: true }, 2024: { value: 30, percent: 85, isDown: true }, 2025: { value: 40, percent: 133, isDown: false }, 2026: { value: 25, percent: 62, isDown: true } } },
                    { id: 'fai-8', title: 'S1 - Pendidikan Guru Madrasah Ibtidaiyah', years: { 2022: { value: 10, percent: null }, 2023: { value: 10, percent: 100, isDown: false }, 2024: { value: 10, percent: 100, isDown: false }, 2025: { value: 10, percent: 100, isDown: false }, 2026: { value: 10, percent: 100, isDown: false } } },
                ],
            },
            // 5. FTS
            {
                id: 'fts',
                title: 'Fakultas Teknik dan Sains',
                isFaculty: true,
                years: {
                    2022: { value: 400, percent: null },
                    2023: { value: 450, percent: 112, isDown: false },
                    2024: { value: 500, percent: 111, isDown: false },
                    2025: { value: 600, percent: 120, isDown: false },
                    2026: { value: 380, percent: 63, isDown: true },
                },
                children: [
                    { id: 'fts-1', title: 'S1 - Teknik Informatika', years: { 2022: { value: 120, percent: null }, 2023: { value: 140, percent: 116, isDown: false }, 2024: { value: 160, percent: 114, isDown: false }, 2025: { value: 200, percent: 125, isDown: false }, 2026: { value: 130, percent: 65, isDown: true } } },
                    { id: 'fts-2', title: 'S1 - Sistem Informasi', years: { 2022: { value: 100, percent: null }, 2023: { value: 110, percent: 110, isDown: false }, 2024: { value: 120, percent: 109, isDown: false }, 2025: { value: 150, percent: 125, isDown: false }, 2026: { value: 90, percent: 60, isDown: true } } },
                    { id: 'fts-3', title: 'S1 - Teknik Sipil', years: { 2022: { value: 60, percent: null }, 2023: { value: 70, percent: 116, isDown: false }, 2024: { value: 80, percent: 114, isDown: false }, 2025: { value: 90, percent: 112, isDown: false }, 2026: { value: 50, percent: 55, isDown: true } } },
                    { id: 'fts-4', title: 'S1 - Teknik Mesin', years: { 2022: { value: 50, percent: null }, 2023: { value: 55, percent: 110, isDown: false }, 2024: { value: 60, percent: 109, isDown: false }, 2025: { value: 70, percent: 116, isDown: false }, 2026: { value: 40, percent: 57, isDown: true } } },
                    { id: 'fts-5', title: 'S1 - Teknik Elektro', years: { 2022: { value: 30, percent: null }, 2023: { value: 35, percent: 116, isDown: false }, 2024: { value: 40, percent: 114, isDown: false }, 2025: { value: 45, percent: 112, isDown: false }, 2026: { value: 30, percent: 66, isDown: true } } },
                    { id: 'fts-6', title: 'S1 - Ilmu Lingkungan', years: { 2022: { value: 20, percent: null }, 2023: { value: 25, percent: 125, isDown: false }, 2024: { value: 25, percent: 100, isDown: false }, 2025: { value: 30, percent: 120, isDown: false }, 2026: { value: 20, percent: 66, isDown: true } } },
                    { id: 'fts-7', title: 'S1 - Rekayasa Pertanian Dan Biosistem', years: { 2022: { value: 20, percent: null }, 2023: { value: 15, percent: 75, isDown: true }, 2024: { value: 15, percent: 100, isDown: false }, 2025: { value: 15, percent: 100, isDown: false }, 2026: { value: 20, percent: 133, isDown: false } } },
                ],
            },
            // 6. Pascasarjana
            {
                id: 'pasca',
                title: 'Sekolah Pascasarjana',
                isFaculty: true,
                years: {
                    2022: { value: 80, percent: null },
                    2023: { value: 90, percent: 112, isDown: false },
                    2024: { value: 100, percent: 111, isDown: false },
                    2025: { value: 120, percent: 120, isDown: false },
                    2026: { value: 70, percent: 58, isDown: true },
                },
                children: [
                    { id: 'pasca-1', title: 'S3 - Ekonomi Syariah (S3)', years: { 2022: { value: 10, percent: null }, 2023: { value: 10, percent: 100, isDown: false }, 2024: { value: 15, percent: 150, isDown: false }, 2025: { value: 15, percent: 100, isDown: false }, 2026: { value: 10, percent: 66, isDown: true } } },
                    { id: 'pasca-2', title: 'S2 - Ekonomi Syariah (S2)', years: { 2022: { value: 20, percent: null }, 2023: { value: 25, percent: 125, isDown: false }, 2024: { value: 20, percent: 80, isDown: true }, 2025: { value: 25, percent: 125, isDown: false }, 2026: { value: 15, percent: 60, isDown: true } } },
                    { id: 'pasca-3', title: 'S2 - Manajemen (S2)', years: { 2022: { value: 20, percent: null }, 2023: { value: 20, percent: 100, isDown: false }, 2024: { value: 25, percent: 125, isDown: false }, 2025: { value: 30, percent: 120, isDown: false }, 2026: { value: 15, percent: 50, isDown: true } } },
                    { id: 'pasca-4', title: 'S2 - Komunikasi Dan Penyiaran Islam (S2)', years: { 2022: { value: 10, percent: null }, 2023: { value: 10, percent: 100, isDown: false }, 2024: { value: 10, percent: 100, isDown: false }, 2025: { value: 15, percent: 150, isDown: false }, 2026: { value: 10, percent: 66, isDown: true } } },
                    { id: 'pasca-5', title: 'S3 - Pendidikan Agama Islam (S3)', years: { 2022: { value: 5, percent: null }, 2023: { value: 5, percent: 100, isDown: false }, 2024: { value: 5, percent: 100, isDown: false }, 2025: { value: 10, percent: 200, isDown: false }, 2026: { value: 5, percent: 50, isDown: true } } },
                    { id: 'pasca-6', title: 'S2 - Teknologi Pendidikan (S2)', years: { 2022: { value: 10, percent: null }, 2023: { value: 10, percent: 100, isDown: false }, 2024: { value: 10, percent: 100, isDown: false }, 2025: { value: 10, percent: 100, isDown: false }, 2026: { value: 10, percent: 100, isDown: false } } },
                    { id: 'pasca-7', title: 'S2 - Pendidikan Agama Islam (S2)', years: { 2022: { value: 5, percent: null }, 2023: { value: 10, percent: 200, isDown: false }, 2024: { value: 15, percent: 150, isDown: false }, 2025: { value: 15, percent: 100, isDown: false }, 2026: { value: 5, percent: 33, isDown: true } } },
                ],
            },
            // 7. FIKES
            {
                id: 'fik',
                title: 'Fakultas Ilmu Kesehatan',
                isFaculty: true,
                years: {
                    2022: { value: 200, percent: null },
                    2023: { value: 250, percent: 125, isDown: false },
                    2024: { value: 300, percent: 120, isDown: false },
                    2025: { value: 350, percent: 116, isDown: false },
                    2026: { value: 200, percent: 57, isDown: true },
                },
                children: [
                    { id: 'fik-1', title: 'S1 - Kesehatan Masyarakat', years: { 2022: { value: 100, percent: null }, 2023: { value: 120, percent: 120, isDown: false }, 2024: { value: 150, percent: 125, isDown: false }, 2025: { value: 180, percent: 120, isDown: false }, 2026: { value: 100, percent: 55, isDown: true } } },
                    { id: 'fik-2', title: 'S1 - Gizi', years: { 2022: { value: 100, percent: null }, 2023: { value: 130, percent: 130, isDown: false }, 2024: { value: 150, percent: 115, isDown: false }, 2025: { value: 170, percent: 113, isDown: false }, 2026: { value: 100, percent: 58, isDown: true } } },
                ],
            },
        ],
    },
];

const GENAP_NODE_VALUES = {
    univ: { 2022: 52, 2023: 64, 2024: 79, 2025: 306, 2026: 0, 2027: 0 },
    fkip: { 2022: 4, 2023: 3, 2024: 2, 2025: 155, 2026: 0, 2027: 0 },
    'fkip-1': { 2022: 0, 2023: 0, 2024: 0, 2025: 0, 2026: 0, 2027: 0 },
    'fkip-2': { 2022: 0, 2023: 0, 2024: 0, 2025: 0, 2026: 0, 2027: 0 },
    'fkip-3': { 2022: 1, 2023: 1, 2024: 0, 2025: 0, 2026: 0, 2027: 0 },
    'fkip-4': { 2022: 1, 2023: 1, 2024: 0, 2025: 0, 2026: 0, 2027: 0 },
    'fkip-5': { 2022: 0, 2023: 0, 2024: 2, 2025: 152, 2026: 0, 2027: 0 },
    'fkip-6': { 2022: 2, 2023: 1, 2024: 0, 2025: 3, 2026: 0, 2027: 0 },
    hukum: { 2022: 1, 2023: 0, 2024: 1, 2025: 59, 2026: 0, 2027: 0 },
    'hukum-1': { 2022: 0, 2023: 0, 2024: 0, 2025: 5, 2026: 0, 2027: 0 },
    'hukum-2': { 2022: 1, 2023: 0, 2024: 1, 2025: 54, 2026: 0, 2027: 0 },
    feb: { 2022: 20, 2023: 24, 2024: 28, 2025: 34, 2026: 0, 2027: 0 },
    'feb-1': { 2022: 9, 2023: 11, 2024: 13, 2025: 16, 2026: 0, 2027: 0 },
    'feb-2': { 2022: 7, 2023: 8, 2024: 9, 2025: 11, 2026: 0, 2027: 0 },
    'feb-3': { 2022: 3, 2023: 4, 2024: 4, 2025: 5, 2026: 0, 2027: 0 },
    'feb-4': { 2022: 1, 2023: 1, 2024: 2, 2025: 2, 2026: 0, 2027: 0 },
    fai: { 2022: 11, 2023: 14, 2024: 18, 2025: 22, 2026: 0, 2027: 0 },
    'fai-1': { 2022: 3, 2023: 4, 2024: 5, 2025: 6, 2026: 0, 2027: 0 },
    'fai-2': { 2022: 2, 2023: 2, 2024: 3, 2025: 3, 2026: 0, 2027: 0 },
    'fai-3': { 2022: 1, 2023: 2, 2024: 2, 2025: 3, 2026: 0, 2027: 0 },
    'fai-4': { 2022: 2, 2023: 3, 2024: 3, 2025: 4, 2026: 0, 2027: 0 },
    'fai-5': { 2022: 1, 2023: 1, 2024: 2, 2025: 2, 2026: 0, 2027: 0 },
    'fai-6': { 2022: 1, 2023: 1, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'fai-7': { 2022: 1, 2023: 1, 2024: 2, 2025: 2, 2026: 0, 2027: 0 },
    'fai-8': { 2022: 0, 2023: 0, 2024: 0, 2025: 1, 2026: 0, 2027: 0 },
    fts: { 2022: 12, 2023: 15, 2024: 18, 2025: 21, 2026: 0, 2027: 0 },
    'fts-1': { 2022: 4, 2023: 5, 2024: 6, 2025: 7, 2026: 0, 2027: 0 },
    'fts-2': { 2022: 3, 2023: 4, 2024: 4, 2025: 5, 2026: 0, 2027: 0 },
    'fts-3': { 2022: 2, 2023: 2, 2024: 3, 2025: 3, 2026: 0, 2027: 0 },
    'fts-4': { 2022: 1, 2023: 2, 2024: 2, 2025: 3, 2026: 0, 2027: 0 },
    'fts-5': { 2022: 1, 2023: 1, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'fts-6': { 2022: 1, 2023: 1, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'fts-7': { 2022: 0, 2023: 0, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    pasca: { 2022: 2, 2023: 4, 2024: 6, 2025: 8, 2026: 0, 2027: 0 },
    'pasca-1': { 2022: 0, 2023: 1, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'pasca-2': { 2022: 1, 2023: 1, 2024: 1, 2025: 2, 2026: 0, 2027: 0 },
    'pasca-3': { 2022: 1, 2023: 1, 2024: 2, 2025: 2, 2026: 0, 2027: 0 },
    'pasca-4': { 2022: 0, 2023: 0, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'pasca-5': { 2022: 0, 2023: 0, 2024: 0, 2025: 1, 2026: 0, 2027: 0 },
    'pasca-6': { 2022: 0, 2023: 1, 2024: 1, 2025: 1, 2026: 0, 2027: 0 },
    'pasca-7': { 2022: 0, 2023: 0, 2024: 0, 2025: 0, 2026: 0, 2027: 0 },
    fik: { 2022: 2, 2023: 4, 2024: 6, 2025: 7, 2026: 0, 2027: 0 },
    'fik-1': { 2022: 1, 2023: 2, 2024: 3, 2025: 4, 2026: 0, 2027: 0 },
    'fik-2': { 2022: 1, 2023: 2, 2024: 3, 2025: 3, 2026: 0, 2027: 0 },
};

const TabelMahasiswaBaru = ({ periode = '2027 Genap' }) => {
    const isGenap = periode.toLowerCase().includes('genap');
    const yearMatch = periode.match(/\d{4}/);
    const selectedYear = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    const endYear = Math.max(2026, selectedYear);
    const tahunList = [endYear - 4, endYear - 3, endYear - 2, endYear - 1, endYear];

    // State untuk accordion/buka tutup fakultas
    const [expanded, setExpanded] = useState(['univ', 'fkip', 'hukum', 'feb', 'fai', 'fts', 'pasca', 'fik']);

    const toggleExpand = (id) => {
        setExpanded((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const getYearValue = (node, yr) => {
        if (yr >= 2027) return 0;
        if (isGenap) {
            return GENAP_NODE_VALUES[node.id]?.[yr] ?? 0;
        }
        return node.years?.[yr]?.value ?? 0;
    };

    const renderYearCells = (node, valueClassName) =>
        tahunList.map((tahun, idx) => {
            const value = getYearValue(node, tahun);
            let percent = null;
            let isDown = false;
            if (idx > 0) {
                const prevValue = getYearValue(node, tahunList[idx - 1]);
                if (prevValue > 0) {
                    percent = Math.round((value / prevValue) * 100);
                    isDown = percent < 100;
                }
            }
            return (
                <td key={tahun} className="py-3 px-2 text-center border-l border-gray-200">
                    <div className="flex flex-col items-center">
                        <span className={valueClassName}>{value.toLocaleString('id-ID')}</span>
                        {percent !== null && (
                            <span className={`text-[11px] font-semibold mt-1 ${isDown ? 'text-red-500' : 'text-emerald-600'}`}>
                                {percent}%
                            </span>
                        )}
                    </div>
                </td>
            );
        });

    return (
        <div className="w-full flex flex-col gap-5 font-sans">

            {/* TABEL MAHASISWA BARU */}
            <div className="w-full overflow-x-auto border border-gray-300 rounded shadow-xs bg-white">
                <table className="w-full min-w-[900px] border-collapse text-[13px] text-gray-800">

                    {/* HEADER TABEL 2 TINGKAT */}
                    <thead>
                        <tr className="bg-[#004b87] text-white text-center font-bold border-b border-white">
                            <th rowSpan="2" className="py-4 px-4 text-center font-bold tracking-wide w-[40%] align-middle border-r border-white">
                                Unit Kerja / Program Studi
                            </th>
                            <th colSpan="5" className="py-2.5 px-2 text-center text-[13px] font-bold tracking-wide">
                                Jumlah Mahasiswa Baru Periode {isGenap ? 'Genap' : 'Ganjil'}
                            </th>
                        </tr>
                        <tr className="bg-[#004b87] text-white text-center text-[13px] font-semibold divide-x divide-white">
                            {tahunList.map((tahun) => (
                                <th key={tahun} className="py-2 px-2 w-[12%] border-t border-white">
                                    {tahun}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* ISI DATA */}
                    <tbody className="divide-y divide-gray-200">
                        {initialDataMahasiswa.map((univ) => {
                            const isUnivOpen = expanded.includes(univ.id);
                            return (
                                <React.Fragment key={univ.id}>
                                    {/* BARIS UNIVERSITAS */}
                                    <tr className="bg-white hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                        <td className="py-3 px-4 cursor-pointer select-none" onClick={() => toggleExpand(univ.id)}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] text-gray-600">{isUnivOpen ? '▼' : '▶'}</span>
                                                <span>{univ.title}</span>
                                            </div>
                                        </td>
                                        {renderYearCells(univ, 'text-[15px]')}
                                    </tr>

                                    {/* BARIS FAKULTAS */}
                                    {isUnivOpen && univ.children.map((fakultas) => {
                                        const isFakOpen = expanded.includes(fakultas.id);
                                        return (
                                            <React.Fragment key={fakultas.id}>
                                                <tr className="bg-white hover:bg-gray-50 transition-colors font-bold text-gray-800">
                                                    <td className="py-3 px-4 pl-10 cursor-pointer select-none" onClick={() => toggleExpand(fakultas.id)}>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] text-gray-600">{isFakOpen ? '▼' : '▶'}</span>
                                                            <span>{fakultas.title}</span>
                                                        </div>
                                                    </td>
                                                    {renderYearCells(fakultas, 'text-[14px]')}
                                                </tr>

                                                {/* BARIS PRODI */}
                                                {isFakOpen && fakultas.children.map((prodi) => (
                                                    <tr key={prodi.id} className="bg-white hover:bg-gray-50 text-[13px] text-gray-700 border-b border-gray-200">
                                                        <td className="py-3 px-4 pl-16">
                                                            {prodi.title}
                                                        </td>
                                                        {renderYearCells(prodi, 'text-[13px]')}
                                                    </tr>
                                                ))}
                                            </React.Fragment>
                                        );
                                    })}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default TabelMahasiswaBaru;