import { useState } from "react"

function Likes (){
const [contador, setContador] = useState(0);
const [contador2, setContador2] = useState(0);

    function addLike() {
        setContador(contador + 1 )
    }

    function addDislike() {
        setContador2(contador2 + 1 )
    }


    return (

        <>
        
        <button onClick={addLike}>
            Likes
        </button>
        <p>Voce tem {contador}</p>

        <button onClick={addDislike}>
            Dislike 
        </button>
        <p>Voce tem {contador2}</p>


        </>
    )
}
export default Likes