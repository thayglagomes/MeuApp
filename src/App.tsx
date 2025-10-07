import React from 'react';
import { View, StyleSheet} from 'react-native';
import Botao from './components/Botao';
// import CompPadrao, { Comp1, Comp2 } from './components/Multi'; // importando componentes nomeados
// // como usei o export default, posso escolher o nome que quiser
// import Primeiro from './components/Primeiro';
// import MinMax from './components/MinMax';
// import Titulo from './components/Titulo';

// function App() {
//     return <Primeiro />;
// }
// export default App;

// É o mesmo fazer:
const App = () => {
  return (
    <View style={styles.App}>
        <Botao />
        {/* <Botao /> */} 
        {/* <Titulo principal="dasdas" secundario="dadas" /> */}
        {/* <MinMax min={3} max={20} />
        <MinMax min={2} max={94} />
        <CompPadrao />
        <Comp1 />
        <Comp2 />
        <Primeiro /> */}
    </View>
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