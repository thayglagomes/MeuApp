import React from 'react';
import {View, Text } from 'react-native';
import Estilos from './Estilos';

const ParImpar = ({num=0}) => {
    
    //######## FORMA SIMPLIFICADA #############
    // if(num % 2 === 0) {
    //     return (
    //         <View>
    //             <Text style={Estilos.textG}>O resultado é:</Text>
    //             <Text style={Estilos.textG}>Par</Text>
    //         </View>
    //     );
    // } else{
    //     return (
    //          <View>
    //             <Text style={Estilos.textG}>O resultado é:</Text>
    //             <Text style={Estilos.textG}>Ímpar</Text>
    //         </View>
    //     )
    // }

    //######## FORMA COMPLETA #############
    return (
        <View>
            <Text style={Estilos.textG}>O resultado é:</Text>
            {num % 2 === 0 
                ? <Text style={Estilos.textG}>Par</Text> 
                : <Text style={Estilos.textG}>Ímpar</Text>
            }
        </View>
    );
};

export default ParImpar;