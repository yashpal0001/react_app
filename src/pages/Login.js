
import { View,Text,TextInput,TouchableOpacity,StyleSheet,Image,SafeAreaView} from 'react-native';
import BlueButton from '../component/buttons/bluebutton';
import Inputs from '../component/inputs/input';
import Textbutton from '../component/buttons/textbutton';




import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Home from './home';


export default function Login() {

    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const { login } = useAuth();
  const navigation = useNavigation();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

    if (response.ok) {

   await AsyncStorage.setItem("email", email);   // login user ka email save

//  Alert.alert("Success", data.message);
//         navigation.navigate("/home");
}

    } catch (error) {
      console.error("Error:", error);
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>

        <Image 
        source={require("../assest/images/nav_icon.png")}
        style={styles.logo}
        />
     
        <View style={styles.formContainer}>
          
         <Inputs inputtext={" email " }
         onChange={(e) => setEmail(e.target.value)}/>
       

         <Inputs inputtext={"password"}
         onChange={(e) => setPassword(e.target.value)}/>
      

         {/* loginButton */}
        {/* <BlueButton text={"Log In"} command={()=> {navigation.navigate("Home")}}></BlueButton> */}
          <BlueButton text={"Log in"}></BlueButton>
        
{/* 
        forgotpassword */}
        <Textbutton textbtn={'Forgot Password?'}></Textbutton>
      </View>

     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 25,
    justifyContent: 'space-between',
  },



  logo: {
    width: 260,
    height: 90,
    alignSelf: 'center',
    marginTop: 60,
  },

  formContainer: {
    marginBottom:260,
  },


 

 
 

})