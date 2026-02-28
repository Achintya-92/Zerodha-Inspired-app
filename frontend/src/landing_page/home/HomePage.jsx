import React from 'react';
import Award from "./Award";
import Hero from "./Hero";
import Navbar from "../../Navbar";
import Stats from "./Stats";
import Pricing from "./Pricing";
import OpenAccount from '../../OpenAccount';
import Footer from '../../Footer';
export default function HomePage(){
    return(<>
    <Navbar/>
    <Hero/>
    <Award/>
<Stats/>
<Pricing/>
<OpenAccount/>
<Footer/>
    </>)
}