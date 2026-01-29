import { useEffect, useState } from "react";
import CountryCard from "./CountryCard";
// import countriesDataa from "../countriesData";
import countriesDataa from "../countriesData";
import ShimmerCard from "./ShimmerCard";

export default function CountriesList({ quary }) {

  const [countriesData, setCountriesData] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/alpha/ca")
      .then((res) => res.json())
      .then((data) => {
        setCountriesData(countriesDataa);
      });
      
  }, []);
  // useEffect(() => {
  //   fetch("https://restcountries.com/v3.1/alpha/ca")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setCountriesData([]);
  //     });
      
  // }, []);

  
  if(countriesData.length === 0) {
    return <ShimmerCard /> 
  } 
  
  return (
      <div className="countries-container">
        {countriesData
          .filter((country) =>
            country.name.common.toLowerCase().includes(quary) || country.region.toLowerCase().includes(quary) 
          )
          .map((country) => {
            return (
              <CountryCard
                key={country.name.common}
                name={country.name.common}
                imgSrc={country.flags.svg}
                imgAlt={country.flags.alt}
                population={country.population}
                region={country.region}
                capital={country.capital?.[0]}
                data={country}
              />
            );
          })}
      </div>
    
  );
}
