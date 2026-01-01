import { View } from "react-native"
import RoomType from "../../components/RoomTypes"
import MyStyles from "../../styles/MyStyles";
import Room from "../../components/Rooms";


const Home = () => {
    return (
        <View style={[MyStyles.container, MyStyles.margin]} >
            <RoomType />
            <Room />
        </View>
    )
}

export default Home;