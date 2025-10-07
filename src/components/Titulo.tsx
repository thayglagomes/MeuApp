import React from 'react'
import { Text } from 'react-native'
import estilo from './Estilos'

export default (props: { principal: string, secundario: string }) => {
    return (
        <React.Fragment>
            <Text style={estilo.textG}>{props.principal}</Text>
            <Text> {props.secundario}</Text>
        </React.Fragment>
    )
}