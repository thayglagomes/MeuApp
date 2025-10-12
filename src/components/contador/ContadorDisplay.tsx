import React from 'react';
import { View, Text, StyleSheet} from 'react-native';
import Estilos from '../Estilos';

type Props = {
    num: number;
};

export default function ContadorDisplay (props: Props) {
  return (
    // <Text style={Estilos.textG}>
    //   Olá, mundo! {props.num}
    // </Text>

    <View style={style.Display}>
        <Text style={[Estilos.textG, style.DisplayText]}>
            {props.num}
        </Text> 
    </View>
  );
};

const style = StyleSheet.create({
    Display: {
        backgroundColor: '#000',
    },
    DisplayText: {
        color: '#FFF',
        padding: 20,
        width: 300,
    }
})


