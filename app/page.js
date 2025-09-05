import toknersData from "@/assets/assets";
import Differnce from "@/components/Difference";
import ForUs from "@/components/ForUs";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar {...toknersData.navbar} />
      <Hero {...toknersData.hero} />
      <ForUs {...toknersData.forus} />
      <Differnce {...toknersData.difference} />
    </>
  );
}
