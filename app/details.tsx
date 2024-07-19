import { Background } from '@/components/Background';
import { Character } from '@/components/Character';
import { useEffect, useState } from 'react';
import { View, StyleSheet, Button } from 'react-native';

import type { Schema } from "../amplify/data/resource";
import { generateClient } from "aws-amplify/data";
import { Method } from 'aws-cdk-lib/aws-apigateway';
const client = generateClient<Schema>();


export default function DetailsScreen() {

  const [showCharacter, setShowCharacter] = useState(false);
  const [todos, setTodos] = useState<Schema["Todo"]["type"][]>([]);
  const [pageTokens, setPageTokens] = useState<(string | null)[]>([null]);
  const [hasMorePages, setHasMorePages] = useState(true);
  

  const fetchTodos = async () => {
    const {
      data: todos,
      nextToken, // Repeat this API call with the nextToken until the returned nextToken is `null`
      errors
    } = await client.models.Todo.list({
      limit: 10, // default value is 100
      nextToken: pageTokens[pageTokens.length - 1]
    });

    if (!nextToken) {
      setHasMorePages(false);
    }

    setPageTokens([...pageTokens, nextToken ?? null]);

    console.log(todos);

  };

  const getImage = () => {
    fetch('https://pic.re/image', {method: "POST"})
      .then(response => response.json())
      .then(data => console.log(data))
  }

  const getQuote = async() => {
    const url = 'https://anime-quotes5.p.rapidapi.com/api.php?random=random';
    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': 'pvF06XeAebmshxzgRmA33YOoqXASp1HhcQAjsnBUpGBsuRkQfa',
        'x-rapidapi-host': 'anime-quotes5.p.rapidapi.com'
      }
    };
    
    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  }

  const onBgAnimationDone = () => {
    setShowCharacter(true);
  }

  return (
    <View style={styles.container}>
      {/* <Background onAnimationDone={onBgAnimationDone}/>
      {showCharacter ? <Character /> : null} */}
      <Button title="Fetch Todos" onPress={getQuote} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
