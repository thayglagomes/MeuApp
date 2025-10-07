import React from 'react';
import { Button } from 'react-native';

type Props = {
  // opcional: você pode receber uma função do componente pai
  onExecutar?: () => void;
};

const BotaoExecutar = ({ onExecutar }: Props) => {
  function executar() {
    console.warn('Executando!');
    if (onExecutar) onExecutar(); // caso o pai envie algo
  }

  return (
  
    <> 
        <Button
            title="Executar 01!"
            onPress={executar}
        />
        
        <Button
            title="Executar 02!"
            onPress={
                function() {
                    console.warn('Executando 02!')
                }}
        />

        <Button
            title="Executar 03!"
            onPress={() => console.warn('Executando 03!')}
        />
    </> 
  );
};

export default BotaoExecutar;
