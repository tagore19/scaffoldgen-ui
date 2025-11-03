'use client';

const testimonials = [
  {
    name: 'Sarah Lee',
    role: 'Full-stack Engineer',
    text:
      'ScaffoldGen shaved hours off my setup time. My team uses it for every POC.',
  },
  {
    name: 'Hector Ramirez',
    role: 'CTO - RapidCycle',
    text:
      'I have seen boilerplate generators before — this one is actually usable.',
  },
  {
    name: 'Marina Popov',
    role: 'Frontend Lead',
    text:
      'Code quality is impressive. Folder layouts are predictable and simple.',
  },
];

export default function Testimonials() {
  return (
    <section className='section bg-white'>
      <div className='container'>
        <h2 className='h2 center'>What people say</h2>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8'>
          {testimonials.map((t) => (
            <div key={t.name} className='testimonial'>
              <p className='testimonial-quote'>&quot;{t.text}&quot;</p>

              <div className='testimonial-meta'>
                <p className='font-semibold'>{t.name}</p>
                <p className='text-muted'>{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
