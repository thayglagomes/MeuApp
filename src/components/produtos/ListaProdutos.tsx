import React from 'react';
import { Text } from 'react-native';
import Produtos from './Produtos';


export default function ListaProdutos () {
  function obterLista(){
    return Produtos.map(p => {
      return (<Text key={p.id}> {p.nome} - R$ {p.preco.toFixed(2)} </Text>
        )
      }
    )
  }
  return (
    <> 
      <Text>
        Lista de Produtos
      </Text>
      {obterLista()}
    </>   
  );
};
