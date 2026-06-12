import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Timeline from "../components/Timeline";

import biography from "../data/biography";

const Biography = () => {
  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-lightGreen">

        <div className="section">

          <h1 className="title text-center">
            Biography
          </h1>

          <p className="subtitle text-center max-w-3xl mx-auto">
            Learn about the life, education, public service
            experience and leadership journey of Engr.
            Rasheed Adebola Shabi.
          </p>

        </div>

      </section>

      <section className="section py-20">

        <Timeline items={biography} />

      </section>

      <Footer />
    </>
  );
};

export default Biography;