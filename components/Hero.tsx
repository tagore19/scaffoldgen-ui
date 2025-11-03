"use client";

export default function Hero() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-extrabold text-dark leading-tight">
          Ship faster with <span className="text-primary">ScaffoldGen</span>
        </h1>

        <p className="text-lg text-muted mt-6 max-w-2xl mx-auto">
          Generate production-ready codebases in seconds. No boilerplate.
        </p>

        <button className="mt-8 px-8 py-3 bg-primary text-white rounded text-lg font-medium hover:opacity-90">
          Install Now
        </button>
      </div>
    </section>
  );
}
