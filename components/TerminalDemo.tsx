'use client';

export default function TerminalDemo() {
  return (
    <section className='section bg-black text-white'>
      <div className='container'>
        <h2 className='h2 center text-white'>Terminal Demo</h2>

        <div className='mt-8 terminal max-w-narrow mx-auto'>
          <p className=''>$ npx scaffoldgen create next my-app <span className='cursor' aria-hidden='true'></span></p>
          <p> Installing dependencies...</p>
          <p> Creating folder structure...</p>
          <p> Configuring environment...</p>
          <p className='text-green-400'>✔ Project created successfully!</p>
        </div>
      </div>
    </section>
  );
}
