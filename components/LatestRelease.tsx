'use client';

export default function LatestRelease() {
  return (
    <section className='section bg-[#FAFAFA]'>
      <div className='container center'>
        <h2 className='h2'>Latest Release</h2>
        <p className='text-muted mt-3 max-w-narrow'>The newest stable version is ready for production.</p>

        <div className='mt-8 card max-w-narrow mx-auto'>
          <p className='text-lg font-semibold'>v2.4.1</p>
          <p className='text-muted mt-3'>Performance improvements & new templates</p>

          <div className='mt-6'>
            <a className='btn btn-primary' href='#'>View Release Notes</a>
          </div>
        </div>
      </div>
    </section>
  );
}
