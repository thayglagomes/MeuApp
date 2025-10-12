import React from 'react';
import { Text } from 'react-native';
import Estilos from './Estilos';

type Props = {
  texto?: string;
};

const MeuComponente = (props: Props) => {
  return (
    <Text style={Estilos.textG}>
      Olá, mundo!
       {props.texto}
    </Text>
  );
};

export default MeuComponente;

//Chamando o componente snippets criado