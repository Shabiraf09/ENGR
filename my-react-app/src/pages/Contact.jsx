import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-lightGreen">

        <div className="section text-center">

          <h1 className="title">
            Contact Office
          </h1>

          <p className="subtitle">
            Reach out for constituency matters,
            community projects or inquiries.
          </p>

        </div>

      </section>

      <section className="section py-20">

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10">

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border p-4 rounded-lg"
            />

            <textarea
              rows="6"
              placeholder="Message"
              className="w-full border p-4 rounded-lg"
            />

            <button
              className="bg-primary text-white px-10 py-4 rounded-lg"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;