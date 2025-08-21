import React, { useEffect, useState } from "react";
import Background from "../component/Background";
import Nav from "../component/Nav";
import Hero from "../component/Hero"; // <-- You must create or import this
import Product from "./Product";
import OurPolicy from "../component/OurPolicy";
import NewLetterBox from "../component/NewLetterBox";
import Footer from "../component/Footer";

function Home() {
    let heroData = [
        { text1: "30% OFF Limited Offer", text2: "Style that" },
        { text1: "Discover the best of bold fashion", text2: "Limited time only!" },
        { text1: "Explore our best collection", text2: "Shop now!" },
        { text1: "Choose your perfect fashion fit", text2: "Now on sale" }
    ];

    let [heroCount, setHeroCount] = useState(0);

useEffect(()=>{
    let interval = setInterval(()=>{
        setHeroCount(prevC => (prevC === heroData.length - 1 ? 0 : prevC + 1));

    },3000)

    return ()=> clearInterval(interval)

},[])

    return (
        <div className="overflow-x-hidden relative top-[70px]">
        <div className="w-[100vw] lg:h-[100vh] md:h-[50vh] sm:h-[30vh]  bg-gradient-to-l from-[#141414] to-[#0c2025]">
            <Nav />
            <Background heroCount={heroCount} />
            <Hero
                heroCount={heroCount}
                setHeroCount={setHeroCount}
                heroData={heroData[heroCount]}
            />
        </div>
        <Product/>
        <OurPolicy/>
        <NewLetterBox/>
        <Footer/>
        </div>
    );
}

export default Home;
