import React from "react";
import { Text } from "react-native";
import estilo from "./Estilos";

export default function () {
    return <Text style={estilo.textG}>Comp Oficial</Text>;
}

export function Comp1() {
    return <Text style={estilo.textG}>Comp #01</Text>;
}

export function Comp2() {
    return <Text style={estilo.textG}>Comp #02</Text>;
}