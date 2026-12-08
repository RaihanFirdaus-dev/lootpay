import Catalog from "@/components/Catalog";
export default function Home() {
  return (
    <>
      <section className="mb-8">
        <h1 className="font-head text-4xl font-bold leading-tight md:text-5xl">Top-up game, langsung masuk ke akunmu.</h1>
        <p className="mt-3 max-w-xl text-mute">Pilih game, isi ID, bayar. Tanpa daftar dan tanpa biaya layanan. Punya akun? Riwayat dan poin reward tersimpan otomatis.</p>
      </section>
      <Catalog />
    </>
  );
}
