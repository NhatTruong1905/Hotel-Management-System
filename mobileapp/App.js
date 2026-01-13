import Home from "./screens/Home/Home";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Login from "./screens/Home/Login";
import Register from "./screens/Home/Register";
import { NavigationContainer } from "@react-navigation/native";
import { Icon } from "react-native-paper";
import { HotelUserContext } from "./utils/contexts/HotelUserContext";
import User from "./screens/User/User";
import HotelUserReducer from "./utils/reducers/HotelUserReducer";
import { useContext, useEffect, useReducer } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPIs, endpoints } from "./utils/APIs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Booking from "./screens/Home/Booking/Booking";
import MyBooking from "./screens/Home/Booking/MyBooking";
import BookingDetail from "./screens/Home/Booking/BookingDetail";

const Stack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator();
const AuthNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ title: "Đăng nhập" }}
      />
      <Stack.Screen
        name="Register"
        component={Register}
        options={{ title: "Đăng ký" }}
      />
    </Stack.Navigator>
  );
};

const Tab = createBottomTabNavigator();
const TabNavigator = () => {
    const [user, dispatch] = useContext(HotelUserContext);

    const checkLogin = async () => {
        try {
            const token = await AsyncStorage.getItem("token");
            if (token !== null) {
                try {
                    const res = await authAPIs(token).get(endpoints["current-user"]);
                    dispatch({type: "login", payload: res.data,});
                } catch (err) {
                    console.log(err);
                }
            }
        } catch (ex) {
            console.error("Lỗi khôi phục đăng nhập:", ex);
        }
    };

    useEffect(() => {
        checkLogin();
    }, []);

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          title: "Trang chủ",
          tabBarIcon: () => <Icon source="home" size={30} />,
        }}
      />
      {user === null ? (
        <>
          <Tab.Screen
            name="Auth"
            component={AuthNavigator}
            options={{
              title: "Đăng nhập",
              headerShown: false,
              tabBarIcon: () => <Icon source="login" size={30} />,
            }}
          />
        </>
      ) : (
        <>
          <Tab.Screen
            name="MyBooking"
            component={MyBooking}
            options={{
              title: "Booking",
              tabBarIcon: () => <Icon source="calendar-check" size={30} />,
              unmountOnBlur: true
            }}
          />
          <Tab.Screen
            name="Profile"
            component={User}
            options={{
              title: "Tài khoản",
              tabBarIcon: () => <Icon source="account" size={30} />,
            }}
          />
        </>
      )}
    </Tab.Navigator>
  );
};

const App = () => {
  const [user, dispatch] = useReducer(HotelUserReducer, null);

  return (
    <HotelUserContext.Provider value={[user, dispatch]}>
      <NavigationContainer>
        <MainStack.Navigator>
          <MainStack.Screen
            name="MainTabs"
            component={TabNavigator}
            options={{ title: "Trang chủ", headerShown: false }}
          />
          <MainStack.Screen
            name="Booking"
            component={Booking}
            options={{ headerShown: true, title: "Đặt phòng" }}
          />
          <MainStack.Screen
            name="BookingDetail"
            component={BookingDetail}
            options={{ title: "Chi tiết booking" }} 
          />
        </MainStack.Navigator>
      </NavigationContainer>
    </HotelUserContext.Provider>
  );
};

export default App;
