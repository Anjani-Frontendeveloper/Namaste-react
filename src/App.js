import React from "react";
import ReactDOM from "react-dom/client";
import HeaderComponent from "./components/Header";
import BodyComponent from "./components/Body";
// import BodyPracComponent from "./components/Body_Practice";

const AppLayout = () => {
    return <div className="app">
        <HeaderComponent/>
        <BodyComponent />
        {/* <BodyPracComponent /> */}
    </div>
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);