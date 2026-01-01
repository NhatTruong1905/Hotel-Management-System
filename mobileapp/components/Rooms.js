import { useEffect, useState } from "react"
import { FlatList, Image } from "react-native";
import { View } from "react-native";
import { ActivityIndicator, List } from "react-native-paper";
import MyStyles from "../styles/MyStyles";
import APIs, { endpoints } from "../utils/APIs";


const Room = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadRooms = async () => {
        try {
            setLoading(true);
            let res = await APIs.get(endpoints["rooms"]);
            setRooms(res.data.results);
            console.log(res.data.results);
        }
        catch (error) {
            console.log("Error loading rooms:", error);
        }
        finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        loadRooms();
    }, [])

    return (
        <View>
            <FlatList ListFooterComponent={loading && <ActivityIndicator size="large" />} data={rooms} renderItem={
                                            ({ item }) => <List.Item 
                                                                    title={item.name}
                                                                    left={() => <Image source={{ uri: item.image }} style={[MyStyles.avatar]} />}
                                                            />
                                            }
            />

        </View>
    )
}

export default Room;