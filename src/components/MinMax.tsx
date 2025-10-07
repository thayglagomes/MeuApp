import React from 'react';
import { Text } from 'react-native';
import estilo from './Estilos';

type Props = {
  min: number;
  max: number;
};

export default function MinMax({ min, max }: Props) {
  console.warn({ min, max });

  return (
    <Text style={estilo.textG}>
      O valor mínimo é {min} e o valor máximo é {max}
    </Text>
  );
}
