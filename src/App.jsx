import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SmartControlLab from './components/SmartControlLab';
import SolutionsGrid from './components/SolutionsGrid';
import SecurityShowcase from './components/SecurityShowcase';
import ShowroomSection from './components/ShowroomSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { SMART_SCENES } from './data/smartechData';

export default function App() {
  const defaultScene = SMART_SCENES[2]; // Evening Welcome
  const [activeSceneId, setActiveSceneId] = useState(defaultScene.id);
  const [activeSceneName, setActiveSceneName] = useState(defaultScene.name);
  const [lighting, setLighting] = useState(defaultScene.lighting);
  const [curtains, setCurtains] = useState(defaultScene.curtains);
  const [temperature, setTemperature] = useState(defaultScene.temperature);
  const [security, setSecurity] = useState(defaultScene.security);

  const handleSelectScene = (scene) => {
    setActiveSceneId(scene.id);
    setActiveSceneName(scene.name);
    setLighting(scene.lighting);
    setCurtains(scene.curtains);
    setTemperature(scene.temperature);
    setSecurity(scene.security);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero
          activeScene={activeSceneName}
          lighting={lighting}
          temperature={temperature}
          security={security}
        />
        <SmartControlLab
          activeSceneId={activeSceneId}
          onSelectScene={handleSelectScene}
          lighting={lighting}
          setLighting={(val) => {
            setActiveSceneId('custom');
            setActiveSceneName('Custom Ambience');
            setLighting(val);
          }}
          curtains={curtains}
          setCurtains={(val) => {
            setActiveSceneId('custom');
            setActiveSceneName('Custom Ambience');
            setCurtains(val);
          }}
          temperature={temperature}
          setTemperature={(val) => {
            setActiveSceneId('custom');
            setActiveSceneName('Custom Ambience');
            setTemperature(val);
          }}
          security={security}
          setSecurity={(val) => {
            setActiveSceneId('custom');
            setActiveSceneName('Custom Ambience');
            setSecurity(val);
          }}
        />
        <SolutionsGrid />
        <SecurityShowcase />
        <ShowroomSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
