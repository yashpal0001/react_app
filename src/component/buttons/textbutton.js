import { Text,TouchableOpacity,StyleSheet} from 'react-native';

export default function Textbutton(props){
    return(
          <TouchableOpacity>
                  <Text style={styles.forgotText}>{props.textbtn}</Text>
                </TouchableOpacity>
    )
}



const styles = StyleSheet.create({
  forgotText: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
  },
})
