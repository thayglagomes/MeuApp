import React, { useState } from 'react';
import Filho from './Filho';
import { Text } from 'react-native';
import estilo from '../Estilos'

const Pai = () => {
    const [num, setNumero] = useState<number>(0);
    const [txt, setTexto] = useState<string>('');
    function exibirValor(numero: number, texto: string){
        setNumero(numero);
        setTexto(texto);
    }
   return (
    <>
        <Text style={estilo.textG}>{txt}{num}</Text>
        <Filho 
            a={1}
            b={60}
            funcao={exibirValor}
        />
    </>
  );
};

export default Pai;