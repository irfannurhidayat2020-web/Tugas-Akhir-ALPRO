#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
#include <time.h>

/* Logika perhitungan utama dijalankan dalam bahasa C. */
double hitung_biaya_servis(int jenis_servis, double biaya_sparepart) {
    double tarif = 0;

    switch (jenis_servis) {
        case 1: tarif = 75000; break;   /* Servis ringan */
        case 2: tarif = 50000; break;   /* Ganti oli */
        case 3: tarif = 100000; break;  /* Servis rem */
        case 4: tarif = 250000; break;  /* Servis lengkap */
        default: tarif = 0; break;
    }

    if (biaya_sparepart < 0) biaya_sparepart = 0;
    return tarif + biaya_sparepart;
}

const char *nama_layanan(int jenis_servis) {
    switch (jenis_servis) {
        case 1: return "Servis ringan";
        case 2: return "Ganti oli";
        case 3: return "Servis rem";
        case 4: return "Servis lengkap";
        default: return "Layanan tidak dikenal";
    }
}
