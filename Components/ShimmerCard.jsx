export default function ShimmerCard() {
  return (
    <div className="countries-container">
      {Array.from({ length: 12 }, (v,index) => (
          <div key={index} className="country-card Shimmer-card"></div>
        ))}
    </div>
    ) 
}
