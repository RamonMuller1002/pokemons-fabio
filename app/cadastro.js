import { StyleSheet, TextInput, View, Picker, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { useState } from 'react';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState('');
  const [ano, setAno] = useState('');
  const [carregando, setCarregando] = useState(false);

  const cadastrarJogo = () => {
    if (!nome || !genero || !ano) {
      alert('Preencha todos os campos corretamente!');
      return;
    }

    setCarregando(true);

    const novoJogo = {
      nome,
      genero,
      ano: parseInt(ano),
    };

    fetch('https://www.fabiooliveira.cloud/api_aula/jogos/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'c6a8ea3f9c1e47b2d89f0d41b7f3c2d0',
      },
      body: JSON.stringify(novoJogo),
    })
      .then(resposta => resposta.json()) // <- corrigido (precisa chamar a função)
      .then(dados => {
        alert('Jogo cadastrado com sucesso!');
        setNome('');
        setGenero('');
        setAno('');
        setCarregando(false);
      })
      .catch(erro => {
        alert('Falha ao cadastrar: ' + erro);
        setCarregando(false);
      });
  };

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Salvando...</Text>
      </View>
    );
  }

  return (
    <View>
      <TextInput
        value={nome}
        onChangeText={texto => setNome(texto)}
        placeholder="Nome do jogo"
        style={styles.input}
      />

      <Picker
        selectedValue={genero}
        onValueChange={itemValue => setGenero(itemValue)}
        style={styles.input}
      >
        <Picker.Item label="Selecione o gênero" value="" />
        <Picker.Item label="Ação" value="Ação" />
        <Picker.Item label="Aventura" value="Aventura" />
        <Picker.Item label="RPG" value="RPG" />
        <Picker.Item label="Esportes" value="Esportes" />
        <Picker.Item label="Corrida" value="Corrida" />
        <Picker.Item label="Terror" value="Terror" />
      </Picker>

      <TextInput
        value={ano}
        onChangeText={texto => setAno(texto)}
        placeholder="Ano de lançamento"
        style={styles.input}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrarJogo}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    padding: 10,
    margin: 20,
    borderRadius: 8,
  },
  botao: {
    backgroundColor: '#2554baff',
    padding: 15,
    borderRadius: 10,
    margin: 20,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
