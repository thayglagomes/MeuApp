import React from "react";
import { Text } from "react-native";
import estilo from "./Estilos";

const Primeiro = () => {
  console.warn('Opa!');
  return <Text style={estilo.textG}>Primeiro componente!</Text>;
};

export default Primeiro;