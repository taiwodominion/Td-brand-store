import React from 'react';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BrandNarrative from '../components/BrandNarrative';
import CollectionTeaser from '../components/CollectionTeaser';
import CategoryPortal from '../components/CategoryPortal';
import Ticker from '../components/Ticker';
import Editorial from '../components/Editorial';
import Footer from '../components/Footer';
import '../css/App.css'

function Home() {
  return (
    <>
    <Navbar />
    <Hero />
    <BrandNarrative />
    <CollectionTeaser />
    <CategoryPortal />
    <Ticker />
    <Editorial />
    <Footer />
    </>
  );
}

export default Home;