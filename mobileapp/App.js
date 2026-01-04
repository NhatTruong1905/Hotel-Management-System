import { View } from "react-native"
import Home from "./screens/Home/Home";
import MyStyles from "./styles/MyStyles";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Register from "./screens/Home/Register";
import Login from "./screens/Home/Login";
import { NavigationContainer } from "@react-navigation/native";
import { Icon } from "react-native-paper";
import { UserContext } from "./utils/contexts/UserContext";
import { useContext, useReducer } from "react";
import UserReducer from "./utils/reducers/UserReducer";


const Tab = createBottomTabNavigator()
const TabNavigator = () => {
  const [user,] = useContext(UserContext)
  return (
    <Tab.Navigator>

      <Tab.Screen name="Home" component={Home} options={{ title: "Traveleka", tabBarIcon: () => <Icon source="home" size={30} /> }} />
      {user === null ? <>
        <Tab.Screen name="Đăng nhập" component={Login} options={{ title: "Đăng nhập", tabBarIcon: () => <Icon source="login" size={30} /> }} />
        <Tab.Screen name="Đăng ký" component={Register} options={{ title: "Đăng ký", tabBarIcon: () => <Icon source="account" size={30} /> }} />
      </> : <>
        <Tab.Screen name="Profile" component={User} options={{ title: "Profile", tabBarIcon: () => <Icon source="profile" size={30} /> }} />
      </>}
    </Tab.Navigator>
  )
}

const App = () => {
  const [user, dispatch] = useReducer(UserReducer, null)

  return (
    <UserContext.Provider value={[user, dispatch]}>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </UserContext.Provider>
  )
}

export default App;