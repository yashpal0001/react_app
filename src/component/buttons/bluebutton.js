import { View,Text,TextInput,TouchableOpacity,StyleSheet} from 'react-native';


export default function BlueButton(props){
    return(
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginText}>{props.text}</Text>
           </TouchableOpacity>     
    )
}


const styles = StyleSheet.create({

  loginButton: {
    backgroundColor: '#0095f6',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 5,
  },

  loginText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
})