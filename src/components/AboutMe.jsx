import {aboutMeItems} from "../utils/constants.js";
import AboutMeItem from "./AboutMeItem.jsx";
import {useEffect, useState} from "react";
import {base_url} from "../utils/constants.js";

const AboutMe = () => {
    const [person, setPerson] = useState();

    useEffect(() => {
        fetch(`${base_url}/v1/peoples/1`)
            .then(res => res.json())
            .then(data => setPerson(data))
            .catch(() => setPerson('Failed to fetch data.'));
        // return () => console.log('Component OpeningCrawl unmounted');
    }, [])

    if (person) {
        return (
            <div className="aboutMe">
                {aboutMeItems.map((item) =>
                    <AboutMeItem
                        label={item}
                        value={person[item.toLowerCase().replace(' ', '_').replace(':', '')]}
                        key={item}/>)}
            </div>
        );
    }
};

export default AboutMe;

//     "name": "Luke Skywalker",
//     "gender": "male",
//     "skin_color": "fair",
//     "hair_color": "blond",
//     "height": "172",
//     "eye_color": "blue",
//     "mass": "77",
//     "birth_year": "19BBY",