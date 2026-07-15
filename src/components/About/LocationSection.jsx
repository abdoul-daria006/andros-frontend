function LocationSection() {
  return (
    <section className="bg-gray-100 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Où nous trouver
        </h2>

        <div className="bg-white p-10 rounded-xl shadow-md">

          <p className="text-lg">
            Casablanca, Maroc
          </p>

          <div className="mt-6">
            <iframe
              title="MA Industry Location"
              src="https://maps.google.com/maps?q=MOHAMMEDIA%20PARC%20PLAZA%20C%2C%20Maroc&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="
                w-full
                h-[400px]
                rounded-xl
                shadow-md
              "
            />
          </div>

        </div>

      </div>

    </section>
  );
}

export default LocationSection;