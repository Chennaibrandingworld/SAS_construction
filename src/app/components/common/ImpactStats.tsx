// components/common/ImpactStats.js
const ImpactStats = () => {
  return (
    <section className="py-16 bg-blue-800 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">10,000+</div>
            <p className="text-lg">Students Impacted</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">500+</div>
            <p className="text-lg">Teachers Trained</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">5</div>
            <p className="text-lg">Branches Established</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">15+</div>
            <p className="text-lg">Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
