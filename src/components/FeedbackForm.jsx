const FeedbackForm = () => {
  return (
    <section className="bg-cyan-800 text-white py-12 px-4 rounded-2xl max-w-7xl mx-auto my-12 shadow-xl">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">Savollaringiz bormi?</h3>
          <p className="text-cyan-100 text-sm md:text-base">
            Ma'lumotlaringizni qoldiring, operatorlarimiz siz bilan tez orada bogʻlanishadi.
          </p>
        </div>
        
        <form className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-stretch">
          <input 
            type="text" 
            placeholder="Ismingiz" 
            className="px-4 py-3 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-full sm:w-48 text-sm"
          />
          <input 
            type="tel" 
            placeholder="+998 (__) ___-__-__" 
            className="px-4 py-3 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-full sm:w-48 text-sm"
          />
          <button 
            type="submit" 
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-3 rounded-lg transition text-sm whitespace-nowrap"
          >
            Yuborish
          </button>
        </form>
      </div>
    </section>
  );
};

export default FeedbackForm;