import { View,Text,TextInput,StyleSheet} from 'react-native';

export default function Inputs(props){
    return(
        <TextInput
                  placeholder={props.inputtext}
                               style={styles.input}
                />
    )
}




const styles = StyleSheet.create({
  input: {
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 15,
    color: '#fff',
    fontSize: 16,
    marginBottom: 15,
  },
})