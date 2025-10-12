import React from 'react';
import { Text } from 'react-native';
import Estilos from './Estilos';
import If from './if';

type Props = { 
  usuario?: { 
    nome?: string; 
    email?: string;
  } | null;
};

// usuario = {} -> valor padrão para o caso de não receber o objeto usuario
export default ({ usuario }: Props) => {
  const user = usuario ?? {}; // se for null ou undefined, vira {}
  const estaLogado = !!user.nome && !!user.email;

  return (
    <>
      <If test={estaLogado}>
        <Text style={Estilos.textG}>
          Usuário Logado: Olá, {user.nome}! Seu e-mail é {user.email}.
        </Text>
      </If>

      <If test={!estaLogado}>
        <Text style={Estilos.textG}>
          Olá, visitante!
        </Text>
      </If>
    </>
  );
};
