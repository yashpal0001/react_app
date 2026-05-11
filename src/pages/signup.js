import { View,Text,TextInput,TouchableOpacity,StyleSheet,Image,SafeAreaView} from 'react-native';
import BlueButton from '../component/buttons/bluebutton';
import Inputs from '../component/inputs/input';
import Textbutton from '../component/buttons/textbutton';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';
enableScreens()

import Login from './Login';

import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function Signup(){


    const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmpassword]= useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, contact, password,confirmpassword }),
      });

      const data = await response.json();

      if(password!==confirmpassword){
        alert(data.message)
      }
      
  
      if (response.ok) {
        alert(data.message);

       navigation.navigate("Home");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Error:", error);
    }
  };
    return(
          <SafeAreaView style={styles.container}>
      
              <Image 
              source={require("../assest/images/nav_icon.png")}
              style={styles.logo}
              />
           
              <View style={styles.formContainer}>
                
               <Inputs inputtext={" Username" } 
                onChange={(e) => setName(e.target.value)}/>
      
               <Inputs inputtext={"Email"}
               onChange={(e) => setEmail(e.target.value)}
               />

               <Inputs inputtext={"Phone number"}
                onChange={(e) => setContact(e.target.value)}
               
               />

               <Inputs inputtext={"Password"}
               onChange={(e) => setPassword(e.target.value)}
               />

               <Inputs inputtext={"Confirm Password"}
                onChange={(e) => setConfirmpassword(e.target.value)}
               />
      
               {/* SignupButton */}
              {/* <BlueButton text={"Log In"} command={()=> {navigation.navigate("Home")}}></BlueButton> */}
                <BlueButton text={"Signup"}></BlueButton>

               <Textbutton textbtn={"Already have a account? Log in"} command={()=> {navigation.navigate('Login')}}></Textbutton>
              
              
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
          marginBottom:150,
        },
    
      })



  
