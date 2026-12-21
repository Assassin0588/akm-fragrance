import Navbar from "../../components/Header/Navbar";
import Copyright from "../../components/Footer/Copyright";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-[#ecd381]">About Us</h1>
        <p className="text-[#ecd381] mt-2">Welcome to AKM Fragrance — your trusted online fragrance store.</p>
        <div className="mt-6 p-6 sm:p-8 bg-neutral-900 rounded-xl border border-[#91752e]/60 shadow-sm">
          <p className="text-[#ecd381] text-2xl font-bold  ">Premium Quality & Excellence</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify ">At AKM Fragrance, we believe that every fragrance should reflect quality, elegance, and uniqueness. We offer a carefully selected collection of premium perfumes and traditional attars, focusing on quality, lasting impressions, and a luxurious fragrance experience.</p>
          <p className="text-[#ecd381] text-2xl font-bold mt-4 ">Fragrances for Every Personality</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify" >Every person has a unique personality, and their fragrance should reflect it. That's why we offer a wide variety of scents, from fresh and refreshing to sweet, bold, and luxurious fragrances. Whether it's for everyday use, special occasions, or gifting, we have something for everyone.</p>
          <p className="text-[#ecd381] text-2xl font-bold mt-4 ">Our Promise & Commitment</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify" >Customer satisfaction is at the heart of everything we do. Our goal is to provide exceptional fragrances at reasonable prices while maintaining quality and trust. We believe in building long-term relationships with our customers by offering a smooth shopping experience and fragrances that make every moment memorable.</p>
          <p className="text-[#ecd381] text-3xl text-center font-bold mt-7 ">AKM Fragrance – Leave a Lasting Impression.</p>
        </div>
      </main>
      <Copyright />
    </div>
  )
}

export default About
