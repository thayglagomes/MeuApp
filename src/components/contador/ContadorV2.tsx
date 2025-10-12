import React, { useState } from 'react';
import { Text } from 'react-native';
import Estilos from '../Estilos';
import ContadorDisplay from './ContadorDisplay';
import ContadorBotoes from './ContadorBotoes';

export default function ContadorV2() {
    const [num, setNum] = useState<number>(0);

    const inc = () => setNum(num + 1);
    const dec = () => setNum(num - 1);

    return (
        <>
            <Text style={Estilos.textG}>
                Contador V2
            </Text>
            <ContadorDisplay num={num} />
            <ContadorBotoes inc={inc} dec={dec}/>
        </>
        
    );
};
