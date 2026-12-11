
const Education = () => {
  return (
    <section id="education" className="w-full bg-slate-950 py-10 mt-4">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="my-2 technologies-font text-center text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
          Education
        </h1>

        <article className="max-w-3xl mx-auto mt-8 rounded-xl border border-slate-700 bg-slate-900/70 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            Bachelor of Applied Information Technology
          </h2>
          <p className="mt-2 text-slate-300">SLTC Research University</p>
          <p className="mt-4 text-slate-400">
            GPA: <span className="font-medium text-green-300">3.5</span>
          </p>
        </article>
      </div>
    </section>
  );
};

export default Education;
