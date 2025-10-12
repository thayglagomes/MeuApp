import React from 'react';
import { Button } from 'react-native';

// Tipagem das props
type Props = {
    a: number;
    b: number;
    funcao: (valor: number, texto: string) => void;    
 };

export default function Filho(props: Props) {
  function gerarNumero(min: number, max: number) {
    const fator = max - min + 1;
    return Math.floor(Math.random() * fator) + min;
  }

  return (
    <Button
      title="Executar"
      onPress={function(){
        const n = gerarNumero(props.a, props.b);
        props.funcao(n,'O valor é: ');
      }}
    />
  );
}

