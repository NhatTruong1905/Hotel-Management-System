import { useEffect, useState } from "react"
import { View } from "react-native"
import APIs, { endpoints } from "../utils/APIs"
import { Chip } from "react-native-paper";
import MyStyles from "../styles/MyStyles";



const RoomType = () => {
    const [roomTypes, setRoomTypes] = useState([]);

    const loadRooms = async () => {
        try {
            let res = await APIs.get(endpoints["roomTypes"]);
            setRoomTypes(res.data);
        }
        catch (error) {
            console.log("Error loading rooms:", error);
        }
    }

    useEffect(() => {
        loadRooms();
    }, [])


    return (
        <View style={[MyStyles.row]}>
            {roomTypes.map(r => <Chip key={r.id} icon="label" style={[MyStyles.margin]} >{r.type}</Chip>)}
        </View>
    );
}

export default RoomType;