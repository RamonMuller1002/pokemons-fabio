import {View, Text, ScrollView, ActivityIndicator, StyleSheet} from 'react-native';
import { useState, useEffect } from 'react';
export default function consulta(){
    const [veiculos, setVeiculos] = useState([])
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
            setVeiculos(dados)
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

        <ScrollView>

     
        </ScrollView>
    )
} 