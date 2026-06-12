import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="section py-24">

        <h2 className="title">
          Service. Leadership. Development.
        </h2>

        <p className="subtitle max-w-3xl">
          Dedicated to improving the lives of residents
          of Lagos Mainland Constituency II through
          infrastructure, education, youth empowerment,
          environmental sustainability and community
          development.
        </p>

      </section>

      <Footer />
    </>
  );
};

export default Home;