import React from 'react';
import { Text, FlatList } from 'react-native';
import Produtos from './Produtos';


type Produto = {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
};

export default function ListaProdutosV2 () {
    const produtoRender = ({ item }: { item: Produto }) => (
        <Text> {item.nome} - R$ {item.preco.toFixed(2)} </Text> 
    );
  return (
    <> 
      <Text>
        Lista de Produtos
      </Text>
      <FlatList 
        data={Produtos}
        keyExtractor={item => item.id.toString()} // converte para string
        renderItem={produtoRender}
      />
    </>   
  );
};
