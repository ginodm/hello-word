import { FlatList, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { StatusBar } from 'expo-status-bar';
import React, {useState} from 'react';

export default function ItemsList(props) {
    return (<View tyle={styles.container}>
           {props.lists.map((item) => {
                return(
                    <Text  key={item.key} >Product List {item.key}</Text>
                );
           })}
            
            </View>
        );
}

/*
export default function ItemsList(props) {
  return (<View tyle={styles.container}>
          <FlatList
          data= {props.lists}
          renderItem={({item}) => <Text style={styles.item}>{item.key}</Text>}
          //keyExtractor={item => item.key}
          numColumns={2}
          />
          </View>
      );
}
*/
/*
export default function ItemsList(props) {

  const [selectedId, setSelectedId] = useState();

  const Item = ({item, onPress, backgroundColor, textColor}) =>(
    <TouchableOpacity onPress={onPress} style={[styles.item, {backgroundColor}]}>
    <Text style={[styles.title, {color: textColor}]}>{item.key}</Text>
   </TouchableOpacity>
  );

  const renderItem = ({item}) => {
    const backgroundColor = item.key === selectedId ? '#6e3b6e' : '#f9c2ff';
    const color = item.key === selectedId ? 'white' : 'black';

    return (
      <Item
        item={item}
        onPress={() => setSelectedId(item.key)}
        backgroundColor={backgroundColor}
        textColor={color}
      />
    );
  };

  return (<View tyle={styles.container}>
          <FlatList
          data= {props.lists}
          renderItem={renderItem}
          keyExtractor={item => item.key}
          extraData={selectedId}
          />
          </View>
      );
}
*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
});
