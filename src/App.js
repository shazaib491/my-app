export default function App(){
const username ="Asim khan"
let array=[1,2,3,4,5]
  return <div>
    <ul>
      {array.map(element=>{
        return <li>{element}</li>
      })}
    </ul>
  </div>
}