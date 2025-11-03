'use client';

const users = ['Google','Netflix','Amazon','Airbnb','Stripe','Uber'];

export default function GlobalUsers() {
  return (
    <section className='section bg-white'>
      <div className='container center'>
        <h2 className='h2'>Trusted Worldwide</h2>
        <p className='text-muted mt-3 max-w-narrow'>Developers across the globe build, prototype, and ship faster with ScaffoldGen.</p>

        <div className='flex flex-wrap justify-center gap-8 mt-8 opacity-80'>
          {users.map(u => <div key={u} className='text-lg font-semibold'>{u}</div>)}
        </div>
      </div>
    </section>
  );
}
