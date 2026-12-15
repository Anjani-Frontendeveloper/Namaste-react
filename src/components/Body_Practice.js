import RestroCard from "./ResturantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const BodyPracComponent = () => {
  const [listofRest, setlistofRests] = useState([]);
  const [filteredRest, setFilteredRest] = useState([]); // Holds filtered list for rendering
  const [searchRes, setsearchRes] = useState(""); // Must be an empty string "", not []

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9615398&lng=79.2961468&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    console.log(json);

    const restaurants =
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

    setlistofRests(restaurants);
    setFilteredRest(restaurants); // Populate both lists on initial load
  };

  return listofRest.length === 0 ? (
    <h2>Loading....</h2>
  ) : (
    <div className="mainbody">
      <div className="searchbar">
        <input
          type="text"
          className="search-res"
          value={searchRes}
          onChange={(e) => {
            setsearchRes(e.target.value);
          }}
        />
        <button
          className="searchbtn-res"
          onClick={() => {
            const filteredSearch = listofRest.filter((res) => {
              return res.info.name
                .toLowerCase()
                .includes(searchRes.toLowerCase());
            });
            setFilteredRest(filteredSearch); // Update filteredRest, NOT searchRes
          }}
        >
          Search
        </button>
      </div>

      <div className="restrocards">
        {/* Map over filteredRest instead of listofRest */}
        {filteredRest.map((resturant) => (
          <RestroCard key={resturant.info.id} resData={resturant} />
        ))}
      </div>
    </div>
  );
};

export default BodyPracComponent;