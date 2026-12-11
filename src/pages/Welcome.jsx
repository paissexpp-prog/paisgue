import { AlertTriangle, Send, ExternalLink, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Helmet } from 'react-helmet-async';

export default function Welcome() {
  const { color } = useTheme();

  return (
    <div className="relative isolate flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Helmet>
        <title>RuangOTP - Pemberitahuan Penutupan Layanan Permanen</title>
        <meta
          name="description"
          content="Layanan RuangOTP telah ditutup secara permanen. Silakan cek informasi resmi di channel Telegram t.me/ruangotp untuk melakukan proses pengajuan refund."
        />
        <link rel="canonical" href="https://ruangotp.io/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ruangotp.io/" />
        <meta property="og:site_name" content="RuangOTP" />
        <meta property="og:title" content="RuangOTP - Pemberitahuan Penutupan Layanan Permanen" />
        <meta
          property="og:description"
          content="Layanan RuangOTP telah ditutup secara permanen. Cek informasi resmi mengenai refund melalui Telegram t.me/ruangotp."
        />
        <meta property="og:image" content="https://cdn.nekohime.site/file/uoprd9bu.jpeg" />
        <meta property="og:locale" content="id_ID" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@ruangotp" />
        <meta name="twitter:title" content="RuangOTP - Penutupan Layanan Permanen" />
        <meta
          name="twitter:description"
          content="Layanan RuangOTP telah ditutup secara permanen. Cek informasi refund di t.me/ruangotp."
        />
        <meta name="twitter:image" content="https://cdn.nekohime.site/file/uoprd9bu.jpeg" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="Indonesian" />
        <meta name="author" content="RuangOTP" />
        <html lang="id" />
      </Helmet>

      {/* Dekorasi latar belakang */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-72"
        aria-hidden="true"
      >
        <div
          className={`relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr ${color.gradient} opacity-15 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]`}
        />
      </div>

      {/* Konten Utama */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-6 py-10 sm:py-16">
        <div className="w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:p-10">
          {/* Ilustrasi Penutupan */}
          <div className="mb-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-700/80 sm:p-3">
            <img
              src="/ilustrasi-penutupan.svg"
              alt="Ilustrasi Penutupan Layanan RuangOTP"
              width={780}
              height={500}
              className="mx-auto h-auto w-full max-w-[780px] rounded-xl object-contain"
            />
          </div>

          {/* Logo & Brand */}
          <div className="mb-6 flex flex-col items-center text-center">
            <img
              src="https://cdn.nekohime.site/file/uoprd9bu.jpeg"
              alt="RuangOTP Logo"
              className="mb-4 h-16 w-16 rounded-full border-2 border-slate-200 object-cover shadow-md dark:border-slate-700"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-400">
              <AlertTriangle size={14} />
              Penutupan Layanan Permanen
            </span>
          </div>

          {/* Judul & Pesan Utama */}
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Layanan RuangOTP Ditutup Permanen
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Terima kasih kepada seluruh pengguna yang telah mempercayai dan menggunakan layanan{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">RuangOTP</span>.
              Dengan berat hati kami menginformasikan bahwa seluruh operasional layanan kami telah
              dihentikan secara permanen.
            </p>
          </div>

          {/* Informasi Refund */}
          <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${color.bg} ${color.text}`}>
                <Info size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Informasi Pengajuan Refund
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                  Bagi pengguna yang masih memiliki sisa saldo atau ingin melakukan refund, silakan
                  cek informasi dan panduan resminya melalui channel Telegram kami di{' '}
                  <a
                    href="https://t.me/ruangotp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-bold underline underline-offset-2 ${color.text}`}
                  >
                    t.me/ruangotp
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Tombol Aksi Utama */}
          <div className="mt-7 flex flex-col items-center">
            <a
              href="https://t.me/ruangotp"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-sm font-bold shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] sm:text-base ${color.btn}`}
            >
              <Send size={18} />
              <span>Cek Info Refund di Telegram</span>
              <ExternalLink size={15} className="opacity-80" />
            </a>
            <p className="mt-3 text-xs font-medium text-slate-400 dark:text-slate-500">
              Channel resmi: https://t.me/ruangotp
            </p>
          </div>
        </div>
      </main>

      {/* Footer Minimalis */}
      <footer className="border-t border-slate-100 px-6 py-6 text-center dark:border-slate-900">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          &copy; 2026 RuangOTP. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
