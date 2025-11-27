import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import OptInForm from "./components/OptInForm.jsx";
import ThankYouPromo from "./components/ThankYouPromo.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Loader from "./components/loader.jsx";
import TheGsap from "./components/theGsap.jsx";
import Cta from  "./components/cta.jsx"

import "./App.css";


function App() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true); // Loader state

  const handleSubmit = (submittedEmail) => {
    setEmail(submittedEmail);
    setSubmitted(true);
  };

  const handleContinue = () => {
    setSubmitted(false);
    setEmail("");
  };

  return (
    <>
      {/* Loader */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Main App */}
      <div
        className={`transition-opacity duration-1000 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Navbar />
       <TheGsap />
      
         {/* <HeroSection />  */}

      <Cta  />
   

        
      </div>
    </>
  );
}

export default App;