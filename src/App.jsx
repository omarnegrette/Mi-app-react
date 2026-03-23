import React from "react"
import Navbar from "./componentes/Navbar"
import LeftColumn from "./componentes/LeftColumn"
import MiddleColumn from "./componentes/MiddleColumn"
import RightColumn from "./componentes/RightColumn"
import Footer from "./componentes/Footer"
import Publish from "./componentes/Publish"




export default function App() {
  return (
    <>
      <Navbar />
      < div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px" }}>
        {/* <!-- The Grid --> */}
        < div className="w3-row" >
          {/* <!-- Left Column --> */}
          < div className="w3-col m3" >
            <LeftColumn/>
          </div >
          <div className="w3-col m7">
            <MiddleColumn/>
          <Publish />
          <Publish />
          <Publish />
          </div>
          <div className="w3-col m2">
            <RightColumn/>
          </div>
        </div >
      </div >
      <Footer />
    </>
  );
}