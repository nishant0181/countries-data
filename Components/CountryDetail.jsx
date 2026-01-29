import {  useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import ShimmerCardofDetails from "./ShimmerCardofDetails";
import { useWindowSize } from "../hooks/useWindowSize";
import { useTheme } from "../hooks/useTheme";

export default function CountryDetail() {
  const [isDark] = useTheme();

  const params = useParams();
  const countryName = params.country;
  const { state } = useLocation();


  const [countryData, setCountryData] = useState(null);
  const [notFound, setnotFound] = useState(false);



  const windowSize = useWindowSize()

  function setCountryDataFunction(data) {
    setCountryData({
      name: data.name.common,
      nativeName: Object.values(data.name.nativeName)[0].common,
      imgSrc: data.flags.svg,
      imgAlt: data.flags.alt,
      population: data.population,
      region: data.region,
      capital: data.capital?.[0],
      currencies: data.currencies,
      subregion: data.subregion,
      topLevelDomain: data.tld.join(", "),
      languages: data.languages,
      borders: [],
    });

    if (data.borders != null) {
      Promise.all(
        data.borders.map((border) => {
          return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
            .then((res) => res.json())
            .then(([borderCountry]) => borderCountry.name.common);
        }),
      ).then((borders) => {
        setCountryData((prevState) => ({ ...prevState, borders }));
      });
    }
  }

  useEffect(() => {
    if (state) {
      setCountryDataFunction(state);
      return;
    }

    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        setCountryDataFunction(data);
      })
      .catch((err) => {
        console.log(err);
        setnotFound(true);
      });
  }, [countryName]);

  if (notFound) {
    return <div>Sorry Country Notttt Found</div>;
  }

  return countryData === null ? (
    <ShimmerCardofDetails />
  ) : (
    <main className={`${isDark && "dark"}`}>
      <h1 style={{ textAlign: "center" }}>{windowSize.width} x {windowSize.height}</h1>
      <div className="country-details-container">
        <span className="back-button" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>
          <button
            onClick={() => history.back()}
            className="BackBtn"
            type="button"
          >
            Back
          </button>
        </span>
        <div className="country-details">
          <img src={countryData.imgSrc} alt={countryData.imgAlt} />
          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <p>
                <b>Native Name: {countryData.nativeName} </b>
                <span className="native-name"></span>
              </p>
              <p>
                <b>
                  Population:{" "}
                  {countryData.population.toLocaleString("en-IN")}{" "}
                </b>
                <span className="population"></span>
              </p>
              <p>
                <b>Region: {countryData.region} </b>
                <span className="region"></span>
              </p>
              <p>
                <b>Sub Region: {countryData.subregion} </b>
                <span className="sub-region"></span>
              </p>
              <p>
                <b>Capital: {countryData.capital} </b>
                <span className="capital"></span>
              </p>
              <p>
                <b>Top Level Domain: {countryData.topLevelDomain} </b>
                <span className="top-level-domain"></span>
              </p>
              <p>
                <b>
                  Currencies:
                  {Object.values(countryData.currencies)
                    .map((currency) => currency.name)
                    .join(", ")}{" "}
                </b>
                <span className="currencies"></span>
              </p>
              <p>
                <b>
                  Languages:{" "}
                  {Object.values(countryData.languages).join(", ")}{" "}
                </b>
                <span className="languages"></span>
              </p>
            </div>
            {countryData.borders && (
              <div className="border-countries">
                <b className="border-countries" id="bordercountries">
                  {countryData.borders.map((border) => (
                    <Link key={border} to={`/${border}`}>
                      {border}
                    </Link>
                  ))}
                </b>
                &nbsp;
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
