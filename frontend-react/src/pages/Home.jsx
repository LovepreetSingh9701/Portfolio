import Hero from "../components/Hero";
import About from "../components/About";
import Background from "../components/Background";
import Skills from "../components/Skills";
import FeaturedProjects from "../components/FeaturedProjects";

function Home({ data }) {
  const { profile, site = {} } = data;

  return (
    <>
      <Hero profile={profile} site={site} />
      <About profile={profile} />
      <Background education={data.education} experience={data.experience} />
      <Skills categories={data.skillCategories} />
      <FeaturedProjects projects={data.projects} />
    </>
  );
}

export default Home;