import { useState } from "react";
import LandingPage from "../LandingPage";
import LoginPage from "../LoginPage";
import PricingPage from "../PricingPage";

export default function App() {
  const [page, setPage] = useState("landing");
  function one(){
    let x=10;
    return x;
  }
  return (
    <>
      {page === "landing" && <LandingPage sendingData={one()} goToLogin={() => setPage("login")} goToPricing={() => setPage("pricing")} />}
      {page === "login" && <LoginPage sendingData={one()} goToHome={() => setPage("landing")} />}
      {page === "pricing" && <PricingPage goToPricing={() => setPage("pricing")} />}
    </>
  );
}


