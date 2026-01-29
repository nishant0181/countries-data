import { useParams } from "react-router"

export default function user() {
    const param = useParams();
    console.log(param);
  return (
    <div><div>Nishant Dhanani ! </div></div>
  )
}
