import { useEffect, useState } from "react"
import { getLatestMovie } from "../hooks/useTitles";
import './css/HeroSection.css'

const HeroSection = () => {
    const[title,setTitle] = useState("");
    const[imageURL,setImageURL] = useState(null);

    const getData = async () => {
        const data = await getLatestMovie();
        setTitle(data.titles[0].primaryTitle);
        setImageURL(data.titles[0].primaryImage.url)
    }

    useEffect(() => {
        getData()
    },[])

    return (
        <>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: "gray",
        padding: "5px"
        }}>
            <div className="container">
                <div className="left-panel">
                    <img className="today-show-image" src={imageURL} alt="show" />
                </div>
                <div className="right-panel">
                    <div className="show-name">{title}</div>
                    <button className="play-show">Play</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default HeroSection