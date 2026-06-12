import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">

      <img
        src="/images/assembly-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 section min-h-screen flex items-center">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          <div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Engr. Rasheed
              <span className="text-green-400 block">
                Adebola Shabi
              </span>
            </h1>

            <p className="text-gray-200 text-xl mt-6">
              Member, Lagos State House of Assembly
              representing Lagos Mainland Constituency II.
            </p>

            <div className="mt-10 flex gap-4">

              <Link
                to="/projects"
                className="bg-primary px-8 py-4 rounded-lg text-white"
              >
                View Projects
              </Link>

              <Link
                to="/biography"
                className="border border-white px-8 py-4 rounded-lg text-white"
              >
                Biography
              </Link>

            </div>

          </div>

          <div className="flex justify-center">

            <img
              src="/images/shabi.png"
              alt="Engr Shabi"
              className="h-[750px] object-contain"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;