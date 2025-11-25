import {aboutMeItems} from "../utils/constants.js";
import AboutMeItem from "./AboutMeItem.jsx";
import {useEffect, useState} from "react";
import {base_url} from "../utils/constants.js";

const AboutMe = () => {
    const [person, setPerson] = useState();

    useEffect(() => {
        const person_data = localStorage.getItem("person_data");
        const date_of_person_data = localStorage.getItem("date_of_person_data");
        const currentDate = new Date();
        const difDateMs = currentDate - new Date(date_of_person_data);
        const difDays = difDateMs/(1000*60*60*24);

        if (person_data && difDays<30) {
            setPerson(JSON.parse(person_data));
        } else {
            fetch(`${base_url}/v1/peoples/1`)
                .then(res => res.json())
                .then(data => {
                    setPerson(data);
                    localStorage.setItem("person_data", JSON.stringify(data));
                    localStorage.setItem("date_of_person_data", currentDate);
                })
        }
    }, [])
    return (
        <>   {!!(person) &&
            <div className="aboutMe">
                {aboutMeItems.map((item) =>
                    <AboutMeItem
                        label={item}
                        value={person[item.toLowerCase().replace(' ', '_')]}
                        key={item}/>)}
            </div>
        } </>
    )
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