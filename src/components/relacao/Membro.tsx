import React from 'react';
import { Text } from 'react-native';
import Estilos from '../Estilos';

type Props = {
    nome: string;
    sobrenome: string;
 }; 

 const Filho = (props: Props) =>{
  
  return (
   <Text style={Estilos.textG} >
    {props.nome} {props.sobrenome}
   </Text>
  );
}

export default Filho;
