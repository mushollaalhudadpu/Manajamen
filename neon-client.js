// Konfigurasi koneksi ke Neon (Data API + Neon Auth).
// Isi dua nilai di bawah ini dari Neon Console (lihat PANDUAN_MIGRASI_NEON.md).
//
// Keduanya BOLEH ada di kode browser: ini hanya alamat endpoint, bukan password database.
// Yang tidak boleh ditaruh di sini adalah connection string Postgres (postgresql://...).

import { createClient } from 'https://esm.sh/@neondatabase/neon-js';

// Contoh: https://ep-xxxx.apirest.c-2.ap-southeast-1.aws.neon.tech/neondb/rest/v1
export const NEON_DATA_API_URL = 'https://ep-shiny-voice-biesw9xj.apirest.c-5.ap-southeast-1.aws.neon.tech/neondb/rest/v1';

// Contoh: https://ep-xxxx.neonauth.c-2.ap-southeast-1.aws.neon.tech/neondb/auth
export const NEON_AUTH_URL = 'https://ep-shiny-voice-biesw9xj.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth';

export const konfigurasiBelumDiisi =
    NEON_DATA_API_URL.startsWith('ISI_') || NEON_AUTH_URL.startsWith('ISI_');

export const neon = konfigurasiBelumDiisi
    ? null
    : createClient({
          auth: {
              url: NEON_AUTH_URL,
              allowAnonymous: true, // pengunjung biasa bisa MEMBACA data tanpa login
          },
          dataApi: { url: NEON_DATA_API_URL },
      });
