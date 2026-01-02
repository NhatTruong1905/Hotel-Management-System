import { useEffect, useState } from "react"
import { View } from "react-native"
import APIs, { endpoints } from "../utils/APIs"
import { Chip, List } from "react-native-paper";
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
        <View style={[MyStyles.margin]} >
            <List.AccordionGroup style={[MyStyles.row]}>
                {roomTypes.map(type => (
                    <List.Accordion key={type.id} id={type.id} title={type.name}>
                        <List.Item title="First item" />
                        <List.Item title="Second item" />
                    </List.Accordion>
                ))}
            </List.AccordionGroup>
        </View>
    );
}
export default RoomType;