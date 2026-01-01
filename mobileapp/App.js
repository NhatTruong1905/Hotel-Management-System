import { View } from "react-native"
import Home from "./screens/Home/Home";
import MyStyles from "./styles/MyStyles";


const App = () => {
  return (
    <View style={[MyStyles.container]} >
      <Home />
    </View>
  )
}

export default App;