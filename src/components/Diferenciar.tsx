import React from 'react';
import { Text, Platform} from 'react-native';
import Estilos from './Estilos';

export default function Diferenciar () {
    if(Platform.OS ==='android'){
        return (<Text style={Estilos.textG}>Android</Text>)
    } else if(Platform.OS === 'ios'){
        return (<Text style={Estilos.textG}>iOS</Text>)
    } else {
        return (<Text style={Estilos.textG}>Eita!!</Text> )
    }
};
