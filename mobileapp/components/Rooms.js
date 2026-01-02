import { useEffect, useState } from "react"
import { FlatList, Image } from "react-native";
import { View } from "react-native";
import { ActivityIndicator, List, Searchbar } from "react-native-paper";
import MyStyles from "../styles/MyStyles";
import APIs, { endpoints } from "../utils/APIs";


const Room = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [q, setQ] = useState("");

    const loadRooms = async () => {
        try {
            setLoading(true);
            let url = `${endpoints["rooms"]}?page=${page}`

            if (q) {
                url = `${url}&q=${q}`;
            }

            let res = await APIs.get(url);
            console.log(res.data.results);

            if (res.data.next == null) {
                setPage(0);
            }

            if (page == 1) {
                setRooms(res.data.results);
            }
            else if (page > 1) {
                setRooms([...rooms, ...res.data.results]);
            }
        }
        catch (error) {
            console.log("Error loading rooms:", error);
        }
        finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        let timer = setTimeout(() => {
            if (page > 0) {
                loadRooms();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [q, page])

    useEffect(() => {
        setPage(1);
    }, [q])

    const loadMore = () => {
        if (page > 0 && !loading) {
            setPage(page + 1);
        }
    }

    return (
        <>
            <Searchbar placeholder="Tìm phòng..." value={q} onChangeText={setQ} />
            <FlatList onEndReached={loadMore} ListFooterComponent={loading && <ActivityIndicator size="large" />} data={rooms} renderItem={
                                            ({ item }) => <List.Item 
                                                                    title={ item.type_detail.name }
                                                                    description={ item.description }
                                                                    left={() => <Image source={{ uri: item.image }} style={[MyStyles.avatar]} />}
                                                            />
                                            }
            />

        </>
    )
}

export default Room;