import { useEffect, useState } from "react";
import {LOGO_URL} from "../utilis/constants";
import react, { useState } from "react";

const HeaderComponent = () => {
    const [reactBtn, setreactBtn] = useState("Login");
    const [onoffBtn, setonoffBtn] = useState("On");

    //when there is no dependency array => useEffect() will be called on every render;
    //when there is a dependency array [] = empty => useeffect() will be called initial render called at once;
    //when there is a value inside dependency array [reactBtn] => useeffect() will be called when the value updated;
     useEffect( ()=> {
        console.log("Use Effect Called");
    }, [reactBtn]);

    return <div className="header">
        <div className="logo-container">
            <img src={LOGO_URL} />
        </div>
        <div className="nav-items">
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Cart</li>
            </ul>
        </div>
        <div className="d-flex">
            <button className="btn-loginout" onClick={ () => {
                reactBtn === "Login"
                    ? setreactBtn ("Logout")
                    : setreactBtn ("Login");
            }}>
               {reactBtn}
            </button>

            <button className="btn-loginout" onClick={ () => {
                onoffBtn === "On"
                ? setonoffBtn ("Off")
                : setonoffBtn ("On")
            }}>
                {onoffBtn}
            </button>
        </div>
    </div>
}

export default HeaderComponent;