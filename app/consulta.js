import {View, Text, ScrollView, ActivityIndicator, StyleSheet} from 'react-native';
import { useState, useEffect } from 'react';
export default function consulta(){
    const [jogos, setjogos] = useState([])
    const [carregando, setCarregando] = useState(true)
        useEffect(()=>{
            fetch('https://www.fabiooliveira.cloud/api_aula/jogos/', {
            method: 'GET',
            headers: {
                "Content-Type" : 'application/json', 
                "Authorization": "c6a8ea3f9c1e47b2d89f0d41b7f3c2d0"
            }
        })
        .then(resposta=>resposta.json())
        .then(dados => { 
            setjogos(dados)
            setCarregando(false)
        })
        .catch(erro=>{alert('falha ao consultar' + erro)})

        })
        if(carregando){
            return(
                <View>
                    <ActivityIndicator size="large" color='blue'/>
                    <Text>carregando...</Text>
                </View>
            )
        }
    return(

        <ScrollView contentContainerStyle={styles.container}>
      {jogos.length === 0 ? (
        <Text>Nenhum veículo encontrado.</Text>
      ) : (
        jogos.map((j, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.text}><Text style={styles.bold}>titulo:</Text> {j.titulo}</Text>
            <Text style={styles.text}><Text style={styles.bold}>Genero:</Text> {j.genero}</Text>
            <Text style={styles.text}><Text style={styles.bold}>Ano:</Text> {j.ano}</Text>
          </View>
        ))
      )}
    </ScrollView>
    )
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
  bold: {
    fontWeight: "bold",
  },
});