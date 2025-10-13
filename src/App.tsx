import React from 'react';
import { StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ListaProdutosV2 from './produtos/ListaProdutosV2';
// import UsuariosLogado from './components/UsuariosLogado';
// import Familia from './components/relacao/Familia';
// import Membro from './components/relacao/Membro';
// import ParImpar from './components/ParImpar';
// import Diferenciar from './components/Diferenciar';
// import ContadorV2 from './components/contador/ContadorV2';  
// import Pai from './components/indireta/Pai';
// import Contador from './components/Contador';
// import Botao from './components/Botao';
// import CompPadrao, { Comp1, Comp2 } from './components/Multi'; // importando componentes nomeados

//// como usei o export default, posso escolher o nome que quiser
// import Primeiro from './components/Primeiro';
// import MinMax from './components/MinMax';
// import Titulo from './components/Titulo';

// ############# FORMA DE FUNÇÃO #############
// function App() {
//     return <Primeiro />;
// }
// export default App;

// ############# FORMA DE ARROW FUNCTION #############
const App = () => {
  return (
    <SafeAreaView style={styles.App}>
      <ListaProdutosV2 />
      {/* <UsuariosLogado usuario={{ nome: 'Thay', email: 'tgc@gmail.com' }} />
      <UsuariosLogado usuario={{ nome: 'Juh' }} />
      <UsuariosLogado usuario={{ email: 'juh@gmail.com'}} />
      <UsuariosLogado usuario={null}/>
      <UsuariosLogado usuario={{}}/> */}
      {/* <Familia>
        <Membro nome="Thay" sobrenome="Gomes"/>
        <Membro nome="Thay" sobrenome="Gomes"/>
      </Familia>
      <Familia>
        <Membro nome="Juh" sobrenome="Oliveira"/>
        <Membro nome="Juh" sobrenome="Gomes"/>
      </Familia> */}
      {/* <ParImpar num={2}/> */}
      {/* <ContadorV2 />
      <Contador inicial={100} passo={10} /> */}
      {/* <Botao />  */}
      {/* <Botao />  */}
      {/* <Titulo principal="dasdas" secundario="dadas" /> */}
      {/* <MinMax min={3} max={20} />
      <MinMax min={2} max={94} /> */}
      {/* <CompPadrao />
      <Comp1 />
      <Comp2 /> */}
      {/*<Primeiro /> */}
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
    App: {        
        flexGrow: 1, // ocupa toda a tela
        justifyContent: 'center', // centraliza no eixo vertical
        alignItems: 'center', // centraliza no eixo horizontal
        padding: 20,
    } 
})