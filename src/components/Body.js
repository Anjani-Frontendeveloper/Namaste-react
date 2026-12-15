import RestroCard from "./ResturantCard";
import { useState } from "../../node_modules/react";
import { useEffect } from "react";
import Shimmer from "./Shimmer";

const BodyComponent = () => {
    const[listofResturants, setListofResturants] = useState([]);
    const[filtertheResturants, setfiltertheResturants] = useState([]);

    const[searchText, setsearchText] = useState("");

    useEffect(() => {
        fetchData();
    }, []);


    const fetchData = async () => {
        const data = await fetch (
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9615398&lng=79.2961468&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );

        const json = await data.json();
        // console.log(json);

        setListofResturants(
            json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants
        );
        setfiltertheResturants(
            json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants
        );
    };

    return listofResturants.length === 0 ? (
        <Shimmer />
    ) : (
        <div className="mainbody">
            <div className="searchbar">
                <input type="text" className="search" value={searchText}
                onChange={(e)=>{
                    setsearchText(e.target.value)
                }}
                />
                <button className="searchbtn" onClick={ ()=> {
                    const filtertheResturants = listofResturants.filter( (res) => {
                        return res.info.name.toLowerCase().includes(searchText.toLowerCase());
                    })

                    setfiltertheResturants(filtertheResturants);
                }}>
                    Search
                </button>
            </div>

            <div className="filter">
                <button className="filterbtn" 
                    onClick={() => {
                    const filteredList = listofResturants.filter(
                        (res) => res.info.rating >= 4
                    );
                    setfiltertheResturants(filteredList);
                }} 
                >
                    Top Rated Resturant
                </button>
            </div>
            <div className="restrocards">
                {filtertheResturants.map((resturant)=> (
                    <RestroCard key={resturant.info.id} resData={resturant} />
                )
                )}
            </div>
        </div>
    )
}

export default BodyComponent;