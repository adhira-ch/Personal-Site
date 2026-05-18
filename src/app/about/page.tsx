import About from "@/components/About";
import Skills from "@/components/Skills";
import FeaturedArticles from "@/components/FeaturedArticles";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div>
      <About />
      <Skills />
      <FeaturedArticles />
    </div>
  );
}
