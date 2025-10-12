import React, { ReactNode } from 'react';
import { Text } from 'react-native';

type Props = {
  children: ReactNode;
};

//RENDERIZAÇÂO CONDICIONAL
const Familia = ({ children }: Props) => {
   return (
    <>
      <Text>[Inicio]Membros da Familia:</Text>
      {children}  {/*Membro que vierem do componente Familia */}
      <Text>[Fim]Membros da Familia:</Text>
    </>
  );
};

export default Familia;