import { useEffect, useState, useCallback } from "react";
import { FlatList, Image, View, Text } from "react-native";
import { ActivityIndicator, Button, List, Searchbar, TextInput } from "react-native-paper";
import MyStyles from "../styles/MyStyles";
import APIs, { endpoints } from "../utils/APIs";

const Room = ({ roomTypeId, roomGroupId }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [q, setQ] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [filterMinPrice, setFilterMinPrice] = useState("");
    const [filterMaxPrice, setFilterMaxPrice] = useState("");


    const loadRooms = async () => {
        if (page === 0) return;

        try {
            setLoading(true);
            let url = `${endpoints["rooms"]}?page=${page}`;

            if (q) url += `&q=${q}`;
            if (roomTypeId) url += `&type_id=${roomTypeId}`;
            if (roomGroupId) url += `&group_id=${roomGroupId}`;
            if (filterMinPrice) url += `&price_min=${filterMinPrice}`;
            if (filterMaxPrice) url += `&price_max=${filterMaxPrice}`;

            let res = await APIs.get(url);
            console.log(res.data.results.map(r => r.type.price));

            if (page === 1) {
                setRooms(res.data.results);
            }
            else {
                setRooms(prev => {
                    const newResults = res.data.results.filter(
                        newItem => !prev.some(oldItem => oldItem.id === newItem.id)
                    );
                    return [...prev, ...newResults];
                });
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
            loadRooms();
        }, 500);
        return () => clearTimeout(timer);
    }, [q, page, roomTypeId, roomGroupId, filterMinPrice, filterMaxPrice]);

    useEffect(() => {
        setPage(1);
    }, [q, roomGroupId, roomTypeId, filterMinPrice, filterMaxPrice]); 

    const loadMore = () => {
        if (!loading && page > 0) {
            setPage(old => old + 1);
        }
    };

    const renderItem = ({ item }) => (
        <List.Item
            title={() => <View><Text style={[MyStyles.textBold, MyStyles.marginText]} >Loại phòng: {item.type.name}.</Text></View>}
            description={() => (
                <View>
                    <Text style={[MyStyles.marginText]} numberOfLines={2}>{item.description}</Text>
                    <Text style={[{color: 'red', fontWeight: 'bold'}, MyStyles.marginText]} >Sức chứa: {item.type.capacity} người.</Text>
                    <Text style={[{color: 'green', fontWeight: 'bold'}, MyStyles.marginText]}>Giá: {parseFloat(item.type.price).toLocaleString("en-us")} VNĐ/Ngày.</Text>
                </View>
            )}
            left={() => <Image source={{ uri: item.image }} style={MyStyles.avatar} />}
            onPress={() => console.log("Selected room:", item.id)}
        />
    );


    return (
        <>
            <Searchbar 
                placeholder="Tìm phòng..." 
                value={q} 
                onChangeText={setQ} 
                style={{ margin: 10 }}
            />
            <View style={[MyStyles.row, MyStyles.padding, {paddingTop: 1}, MyStyles.alignItems, MyStyles.gap]}>
                <TextInput 
                        value={minPrice}
                        onChangeText={(text) => setMinPrice(text)} 
                        mode="outlined" placeholder="Giá từ (VNĐ)" 
                        keyboardType="numeric" style={{ flex: 1 }}
                />
                <TextInput 
                        value={maxPrice}
                        onChangeText={(text) => setMaxPrice(text)} 
                        mode="outlined" 
                        placeholder="Đến giá (VNĐ)" 
                        keyboardType="numeric" 
                        style={{ flex: 1 }}
                />
                <Button mode="contained" onPress={() => {setFilterMinPrice(minPrice); setFilterMaxPrice(maxPrice)}}>Lọc</Button>
            </View>
            <FlatList 
                keyExtractor={(item) => item.id.toString()}
                data={rooms}
                renderItem={renderItem}
                onEndReachedThreshold={0.5} 
                onEndReached={loadMore} 
                ListFooterComponent={loading && <ActivityIndicator size="large" style={{ margin: 10 }} />}
            />
        </>
    );
};

export default Room;