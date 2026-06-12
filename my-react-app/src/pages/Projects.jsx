import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

import projects from "../data/projects";

const Projects = () => {
  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-lightGreen">

        <div className="section">

          <h1 className="title text-center">
            Community Projects
          </h1>

          <p className="subtitle text-center">
            Showcasing projects and initiatives delivered
            for Lagos Mainland Constituency II.
          </p>

        </div>

      </section>

      <section className="section py-20">

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Projects;