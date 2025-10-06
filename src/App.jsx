import React from "react";
import Header from "./components/Header.jsx";
import EventDetails from "./components/EventDetails.jsx";
import Schedule from "./components/Schedule.jsx";
import Speakers from "./components/Speakers.jsx";
import CallToAction from "./components/CallToAction.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <div>
            <Header />
            <EventDetails />
            <Schedule />
            <Speakers />
            <CallToAction />
            <Footer />
        </div>
    );
}

export default App;
