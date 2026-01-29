import { Link } from "react-router";

export default function CountryCard(props) {
    const {name,imgSrc,imgAlt,population,region,capital,data} =props
    

    // name={country.name.common}
    //     imgSrc={country.flags.svg}
    //     imgAlt={country.flags.alt}
    //     population={country.population}
    //     region={country.region}
    //     capital={country.capital}
  return (
    <Link state={data}  className="country-card" to={`/${name}`   }>
      <img  src={imgSrc} alt={imgAlt} />
      <div className="card-text">
        <h3 className="card-title">{name}</h3>
        <p>
          <b>Population: </b>{population.toLocaleString(
                'en-IN'
              )}
        </p>
        <p>
          <b>Region: </b>{region}
        </p>
        <p>
          <b>Capital: </b>{capital}
        </p>
      </div>
    </Link>
  );
}
