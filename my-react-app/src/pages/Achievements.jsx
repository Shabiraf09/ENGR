import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AchievementCard from "../components/AchievementCard";

import achievements from "../data/achievements";

const Achievements = () => {
  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-lightGreen">

        <div className="section">

          <h1 className="title text-center">
            Achievements
          </h1>

          <p className="subtitle text-center">
            A record of impactful leadership,
            community service and public achievements.
          </p>

        </div>

      </section>

      <section className="section py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {achievements.map((item, index) => (
            <AchievementCard
              key={index}
              title={item.title}
              description={item.description}
            />
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Achievements;