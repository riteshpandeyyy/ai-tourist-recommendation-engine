import { useState, useRef } from "react";
import API from "../services/api";

function Home() {

  const [formData, setFormData] = useState({
    season: "",
    budget: "",
    type: "",
    duration: "",
    group: "",
    transport: "",
    weather: "",
  });

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  const resultsRef = useRef(null);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await API.post(
        "/recommend",
        formData
      );

      setPlaces(response.data.places);

      setTimeout(() => {

        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
        });

      }, 300);

    } catch (error) {

      console.log(error);
      alert("Something went wrong");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO SECTION */}

      <div
        className="relative h-[85vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop')",
        }}
      >

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>

        <div className="relative z-10 text-center px-6">

          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6 tracking-tight">

            Explore The World
            <span className="block text-cyan-400">
              With AI Intelligence
            </span>

          </h1>

          <p className="text-zinc-300 max-w-3xl mx-auto text-lg md:text-2xl leading-relaxed">

            Personalized travel recommendations powered
            by intelligent preference analysis and
            semantic matching algorithms.

          </p>

        </div>

      </div>

      {/* FORM SECTION */}

      <div className="max-w-7xl mx-auto -mt-28 relative z-20 px-6">

        <form
          onSubmit={handleSubmit}
          className="backdrop-blur-2xl bg-white/10 border border-white/10 shadow-[0_0_50px_rgba(0,255,255,0.1)] p-8 rounded-[2rem]"
        >

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            <select
              name="season"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Select Season</option>
              <option>Summer</option>
              <option>Winter</option>
              <option>Spring</option>
              <option>Monsoon</option>
            </select>

            <select
              name="budget"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Select Budget</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select
              name="type"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Destination Type</option>
              <option>Mountain</option>
              <option>Beach</option>
              <option>Adventure</option>
              <option>Peaceful</option>
              <option>Historical</option>
              <option>Spiritual</option>
            </select>

            <select
              name="duration"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Trip Duration</option>
              <option>Weekend</option>
              <option>3 Days</option>
              <option>1 Week</option>
            </select>

            <select
              name="group"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Travel Group</option>
              <option>Solo</option>
              <option>Family</option>
              <option>Friends</option>
              <option>Couple</option>
            </select>

            <select
              name="transport"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none"
            >
              <option value="">Transport Preference</option>
              <option>Flight</option>
              <option>Train</option>
              <option>Road Trip</option>
            </select>

            <select
              name="weather"
              onChange={handleChange}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-700 outline-none lg:col-span-3"
            >
              <option value="">Weather Preference</option>
              <option>Cold</option>
              <option>Moderate</option>
              <option>Hot</option>
              <option>Snowfall</option>
            </select>

          </div>

          {/* BUTTON */}

          <div className="mt-8">

            <button
              className="w-full py-5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black text-xl font-bold transition duration-300 shadow-[0_0_40px_rgba(0,255,255,0.3)]"
            >

              {loading
                ? "Analyzing Your Travel Personality..."
                : "Generate AI Recommendations"}

            </button>

          </div>

        </form>

      </div>

      {/* RESULTS */}

      <div
        ref={resultsRef}
        className="max-w-7xl mx-auto px-6 py-24"
      >

        {places.length > 0 && (

          <>

            <h2 className="text-5xl font-black text-center mb-14">

              Your Personalized
              <span className="text-cyan-400">
                {" "}AI Recommendations
              </span>

            </h2>

            <div className="grid lg:grid-cols-3 gap-10">

              {places.map((place, index) => (

                <div
                  key={index}
                  className="group bg-zinc-900/80 backdrop-blur-xl rounded-[2rem] overflow-hidden border border-zinc-800 hover:border-cyan-400 transition duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(0,255,255,0.15)]"
                >

                  <div className="relative overflow-hidden">

                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                    <div className="absolute top-5 right-5 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full text-cyan-400 font-bold border border-cyan-400/30">

                      {place.confidence}% Match

                    </div>

                  </div>

                  <div className="p-7">

                    <div className="flex justify-between items-center mb-4">

                      <h3 className="text-4xl font-black">
                        {place.name}
                      </h3>

                      <span className="text-yellow-400 text-xl font-bold">
                        ★ {place.score}
                      </span>

                    </div>

                    <p className="text-zinc-400 leading-relaxed mb-5 text-lg">
                      {place.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">

                      {place.tags?.map((tag, i) => (

                        <span
                          key={i}
                          className="bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
                        >
                          {tag}
                        </span>

                      ))}

                    </div>

                    <div className="mb-6">

                      <h4 className="text-cyan-400 font-bold text-xl mb-3">
                        Why AI Recommended This
                      </h4>

                      <p className="text-zinc-300 italic leading-relaxed">
                        {place.explanation}
                      </p>

                    </div>

                    <div>

                      <h4 className="font-bold text-xl mb-4">
                        Top Activities
                      </h4>

                      <ul className="space-y-3">

                        {place.activities?.map((activity, i) => (

                          <li
                            key={i}
                            className="flex items-center gap-3 text-zinc-300"
                          >

                            <span className="text-cyan-400 text-lg">
                              ✦
                            </span>

                            {activity}

                          </li>

                        ))}

                      </ul>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

      </div>

    </div>

  );

}

export default Home;