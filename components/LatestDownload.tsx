'use client';

export default function LatestDownload() {
  return (
    <section className='section bg-white'>
      <div className='container center'>
        <h2 className='h2'>Download</h2>
        <p className='text-muted mt-3 max-w-narrow'>Install ScaffoldGen CLI and start building full-stack apps in seconds.</p>

        <div className='mt-8 flex flex-col sm:flex-row justify-center gap-4'>
          <a className='btn btn-primary px-8 py-3' href='#'>Mac / Linux</a>
          <a className='btn btn-outline px-8 py-3' href='#'>Windows</a>
        </div>
      </div>
    </section>
  );
}
