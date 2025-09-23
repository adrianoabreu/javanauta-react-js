import { useEffect, useState, useRef } from "react";


function DigitacaoUsuario(){

    const [mensagem, setMensagem] = useState("");
    const [estaDigitando, setEstaDigitando] = useState(false);

    const element = useRef(null)

    useEffect(() => {
        element?.current.focus()
    }, [element])

    useEffect(() => {
        if(mensagem === "") {
            setEstaDigitando(false)
            return;
        }

        setEstaDigitando(true);

        const timeOut = setTimeout(() => {
            setEstaDigitando(false);
        }, 5000)

        return () => clearTimeout(timeOut);

    }, [mensagem])

    return (
        <div>
            {estaDigitando &&
                <div style={{marginBottom: "5px", fontSize: "14px", color:"green"}}>
                    Você está digitando...
                </div>
            }
            <input 
                ref={element}
                type="text" 
                value={mensagem}
                onChange={(event) => {setMensagem(event.target.value)}}
            />
        </div>
    )

}

export default DigitacaoUsuario;