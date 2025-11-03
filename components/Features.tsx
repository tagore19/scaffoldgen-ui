'use client';

const features = [
  { title: 'Multi-Template', desc: 'Create projects using React, Next.js, Express, Django & more.' },
  { title: 'Automatic Routing', desc: 'Instant scaffolding for routes & components.' },
  { title: 'CLI + UI', desc: 'Configure apps visually or via terminal.' },
];

export default function Features() {
  return (
    <section className='section bg-[#FAFAFA]'>
      <div className='container'>
        <h2 className='h2 center'>Features</h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-10'>
          {features.map((f) => (
            <div key={f.title} className='feature-item card text-center'>
              <h3 className='text-xl font-semibold'>{f.title}</h3>
              <p className='text-muted mt-4'>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
