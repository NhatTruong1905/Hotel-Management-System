import { View } from "react-native"
import Home from "./screens/Home/Home";
import MyStyles from "./styles/MyStyles";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Register from "./screens/Home/Register";
import Login from "./screens/Home/Login";
import { NavigationContainer } from "@react-navigation/native";
import { Icon } from "react-native-paper";


const Tab = createBottomTabNavigator()
const TabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} options={{title: "Giao diện chính", tabBarIcon: () => <Icon source="home" size={30} />}}/>
      <Tab.Screen name="Đăng nhập" component={Login} options={{title: "Đăng nhập", tabBarIcon: () => <Icon source="login" size={30} />}}/>
      <Tab.Screen name="Đăng ký" component={Register} options={{title: "Đăng ký", tabBarIcon: () => <Icon source="account" size={30} />}}/>
    </Tab.Navigator>
  )
}

const App = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  )
}

export default App;