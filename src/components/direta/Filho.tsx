import React from 'react';
import { Text } from 'react-native';
import Estilos from '../Estilos';

// ✅ Tipando as props corretamente
type Props = {
  a: number;
  b: number;
};

const Filho = ({ a, b }: Props) => {
  return (
    <>
      <Text style={Estilos.textG}>Valor A: {a}</Text>
      <Text style={Estilos.textG}>Valor B: {b}</Text>
    </>
  );
};

export default Filho;