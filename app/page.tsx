import { Hero } from '@app/components/Hero';
import { Experience } from '@app/components/Experience';
import { CraftLab } from '@app/components/CraftLab';
import { StorySection } from '@app/components/StorySection';
import { Footer } from '@app/components/Footer';

export default function Page() {
  return (
    <>
      <Hero />
      <Experience />
      <CraftLab />
      <StorySection />
      <Footer />
    </>
  );
}
