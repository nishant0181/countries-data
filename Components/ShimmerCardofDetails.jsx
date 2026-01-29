export default function ShimmerCardofDetails() {
  return (
    <main>
      <div className="country-details-container ShimmerCardofDetails">
        

        <div className="country-details">
          <div className="BigImage"></div>

          <div className="details-text-container">

            <h1 className="h1Title"></h1>

            <div className="details-text">

              {Array.from({ length: 9 }, (v,index) => (
          <p key={index} className="pTages"></p>
        ))}




             
             </div>
          
          </div>
        </div>
      </div>
    </main>
  );
}
