import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const images = [
  "/images/gallery/gallery1.jpg",
  "/images/gallery/gallery2.jpg",
  "/images/gallery/gallery3.jpg",
  "/images/gallery/gallery4.jpg",
  "/images/gallery/gallery5.jpg",
  "/images/gallery/gallery6.jpg",
];

const Gallery = () => {
  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-lightGreen">
        <div className="section">

          <h1 className="title text-center">
            Gallery
          </h1>

          <p className="subtitle text-center">
            Community engagements, projects, events and
            legislative activities.
          </p>

        </div>
      </section>

      <section className="section py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={image}
                alt=""
                className="w-full h-80 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Gallery;