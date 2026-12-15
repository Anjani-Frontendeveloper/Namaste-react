import { CDN_URL } from "../utilis/constants";

const RestroCard = (props) => {
    const {resData} = props;

    const {
        cloudinaryImageId,
        name,
        cuisines,
        avgRating,
        costForTwo,
        sla
    } = resData?.info;
    return  <div className="restone restcard">
        <div className="restImage">
            <img src={CDN_URL + cloudinaryImageId} alt="{name}"/>
        </div>
        <h3 className="nameofrestro">{name}</h3>
        <h4>{cuisines?.join(", ")}</h4>
        <h4>{avgRating} Stars</h4>
        <h4>{costForTwo}</h4>
        <h4>{sla.slaString}</h4>
    </div>
}

export default RestroCard;