//Enrico Albuquerque Spinardi 3ºDS

import { useState } from 'react'; //useState é usado para gerenciar um estado que nesse caso chama "contador"
import { StyleSheet, Text, View, TouchableOpacity, } from 'react-native';

export default function App() {
    //"contador" representa o estado atual; "setContador" função para atualizarmos o estado; "(0)" valor inicial do estado
    const [contador, setContador] = useState(0)
    //Adiciona +1 ao contador que seu estado atual
    const somar = () => {
      setContador(contador + 1);
    };
    //Adiciona -1 ao contador que seu estado atual
    const subtrair = () => {
      setContador(contador - 1);
    };
    //Zera o contador
    const resetar = () => {
      setContador(0);
    }

    return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Aplicativo de Contador</Text>
      <Text style={styles.nome}>Enrico A. Spinardi 3ºDS</Text>

      <Text style={{
        //estilização do número
        // Condicional para caso contador maior que zero o número se torna verde, e caso contador menor que 0 ele fica vermelho, e caso ele não corresponda nenhum dos dois ele contínua preto.
        color: contador > 0 ? 'green' : contador < 0 ? 'red' : 'black',    
        fontSize: 20,
        padding: 10,
        fontFamily: 'Comic Sans MS',
        fontWeight: 'bold',
        alignItems: 'center',
        justifyContent:'center'  
      }}>{contador}</Text>

      <p style={{
        //Condicional para aviso, que caso o número seja 10 ou -10, ele se torna visível, caso contrário ele fica invisivel
        visibility: contador === 10 || contador === -10 ?  'visible' : 'hidden',
        fontSize: 15,
        padding: 1,
        fontFamily: 'Verdana',
        color: 'Gray'
        }}>Você Clicou Demais!</p>

      <TouchableOpacity onPress={() => { //botão para soma, tendo o limite de dez
        somar;
        setContador(contador => Math.min(contador + 1, 10));
      }} style={styles.botao}>
        Somar
      </TouchableOpacity>

      <TouchableOpacity onPress={() => { //botão de subtração, tendo o limite de -10
        subtrair;
        setContador(contador => Math.max(contador - 1, -10))
      }} style={styles.botao}>
        Subtrair
      </TouchableOpacity>
      
      <TouchableOpacity /*botão é resetado para o número zero*/ onPress={resetar} style={styles.botao}> 
        Resetar 
      </TouchableOpacity>
    </View>
  );
}

//estilização css
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  titulo:{ //estilização do titulo
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'Arial',
    alignItems: 'center',
    justifyContent:'center'  
  },
  botao:{ //estilização do botão
    height: 35,
    width: 75,
    fontSize: 20,
    padding: 5,
    margin: 4,
    borderRadius: 4,
    fontFamily: 'Helvetica',
    color: 'white',
    backgroundColor: '#007bff',
    alignItems: 'center',
    justifyContent:'center',
  }, 
  nome:{ //estilização do nome do aluno
    fontSize: 15,
    padding: 7,
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent:'center'
  },
});
