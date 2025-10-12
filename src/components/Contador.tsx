import React, {useState} from "react";
import { Text, Button } from "react-native";
import Estilos from "./Estilos";

export default ({inicial=0, passo=1}) => {
    const [numero, setNumero] = useState(inicial)

    const inc = () => setNumero(numero + passo)
    const dec = () => setNumero(numero - passo)

    return (
        <>
            <Text style={Estilos.textG}>{numero}</Text>
            <Button title="+" onPress={inc} />
            <Button title="-" onPress={dec} />
        </>
    )
}