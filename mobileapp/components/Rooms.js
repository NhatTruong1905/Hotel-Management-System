import { useEffect, useState, useCallback } from "react";
import { FlatList, Image, View, Text } from "react-native";
import { ActivityIndicator, List, Searchbar } from "react-native-paper";
import MyStyles from "../styles/MyStyles";
import APIs, { endpoints } from "../utils/APIs";

const Room = ({ roomTypeId, roomGroupId }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [q, setQ] = useState("");

    const loadRooms = async () => {
        if (page === 0)
            return;

        try {
            setLoading(true);
            let url = `${endpoints["rooms"]}?page=${page}`;

            if (q)
                url += `&q=${q}`;
            if (roomTypeId)
                url += `&type-detail-id=${roomTypeId}`;

            if (roomGroupId)
                url += `&group_id=${roomGroupId}`;

            let res = await APIs.get(url);

            if (page === 1) {
                setRooms(res.data.results);
            }
            else {
                setRooms(prev => [...prev, ...res.data.results]);
            }

            if (res.data.next === null) {
                setPage(0);
            }
        } catch (error) {
            console.error("Error loading rooms:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setPage(1);
        }, 500);
        return () => clearTimeout(timer);
    }, [q, roomTypeId, roomGroupId]);

    useEffect(() => {
        loadRooms();
    }, [page]); 

    const loadMore = () => {
        if (!loading && page > 0) {
            setPage(old => old + 1);
        }
    };

    const renderItem = ({ item }) => (
        <List.Item
            title={() => <View><Text style={[MyStyles.textBold, MyStyles.marginText]} >Loại phòng: {item.type_detail.name}.</Text></View>}
            description={() => (
                <View>
                    <Text style={[MyStyles.marginText]} numberOfLines={2}>{item.description}</Text>
                    <Text style={[{color: 'red', fontWeight: 'bold'}, MyStyles.marginText]} >Sức chứa: {item.type_detail.capacity} người.</Text>
                    <Text style={[{color: 'green', fontWeight: 'bold'}, MyStyles.marginText]}>Giá: {parseFloat(item.type_detail.price).toLocaleString("en-us")} VNĐ/Ngày.</Text>
                </View>
            )}
            left={() => <Image source={{ uri: item.image }} style={MyStyles.avatar} />}
            onPress={() => console.log("Selected room:", item.id)}
        />
    );

    return (
        <View style={{ flex: 1 }}>
            <Searchbar 
                placeholder="Tìm phòng..." 
                value={q} 
                onChangeText={setQ} 
                style={{ margin: 10 }}
            />
            <FlatList 
                data={rooms}
                renderItem={renderItem}
                onEndReachedThreshold={0.5} 
                onEndReached={loadMore} 
                ListFooterComponent={loading && <ActivityIndicator size="large" style={{ margin: 10 }} />}
            />
        </View>
    );
};

export default Room;