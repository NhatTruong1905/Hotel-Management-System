import { useEffect, useState } from "react";
import { FlatList, Image, View, Text } from "react-native";
import { ActivityIndicator, Button, Chip, Icon, IconButton, List, Searchbar, TextInput } from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";

import MyStyles from "../styles/MyStyles";
import APIs, { endpoints } from "../utils/APIs";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const RoomTypes = ({ roomGroupId }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [filterMinPrice, setFilterMinPrice] = useState("");
    const [filterMaxPrice, setFilterMaxPrice] = useState("");
    const [q, setQ] = useState("");
    const nav = useNavigation();

    const loadRooms = async () => {
        if (page === 0) return;

        try {
            setLoading(true);

            let url = `${endpoints["room-types"]}?page=${page}`;

            if (q)
                url += `&q=${q}`;

            if (roomGroupId) 
                url += `&group_id=${roomGroupId}`;

            if (filterMinPrice) 
                url += `&min_price=${filterMinPrice}`;

            if (filterMaxPrice) 
                url += `&max_price=${filterMaxPrice}`;

            const res = await APIs.get(url);

            if (page === 1) {
                setRooms(res.data.results);
            } else {
                setRooms(prev => {
                    const newItems = res.data.results.filter(
                        r => !prev.some(p => p.id === r.id)
                    );
                    return [...prev, ...newItems];
                });
            }

            if (res.data.next === null) setPage(0);
        } catch (err) {
            console.error("Error loading rooms:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            loadRooms();
        }, 500);
        return () => clearTimeout(timer);
    }, [q, page, roomGroupId, filterMinPrice, filterMaxPrice]);

    useEffect(() => {
        setPage(1);
    }, [q, roomGroupId, filterMinPrice, filterMaxPrice]);

    const loadMore = () => {
        if (!loading && page > 0)
             setPage(p => p + 1);
    };

    const handleNav = async (item) => {
        try {
            const token = await AsyncStorage.getItem("token");
            if (token) {
                nav.navigate("Booking", {typeId: item.id, price: item.price, name: item.name})
            }
            else {
                nav.navigate("Auth", {screen: "Login"});
            }
        }
        catch (err) {
            console.log(err);
        }
    }

    const renderItem = ({ item }) => (
        <List.Item
            onPress={() => handleNav(item)}
            style={MyStyles.padding}
            title={() => (
                <Text style={[MyStyles.textBold, MyStyles.marginText]}>Loại phòng: {item.name}</Text>
            )}
            description={() => (
                <View style={{ gap: 8 }}>
                    <Text style={[MyStyles.marginText, { color: "#555", lineHeight: 20 }]} numberOfLines={2}>{item.description}</Text>

                    <View style={[MyStyles.row, {gap: 5}]}>
                        <View style={[MyStyles.badge]}>
                            <Icon source="account" size={14} color="black" />
                            <Text style={[MyStyles.badgeText]}>{item.capacity} người</Text>
                        </View>
                        <View style={[MyStyles.badge]}>
                            <Icon source="bed" size={14} color="black" />
                            <Text style={[MyStyles.badgeText]}>{item.number_of_beds} giường</Text>
                        </View>
                        <View style={[MyStyles.badge]}>
                            <Icon source="cash" size={18} />
                            <Text style={[MyStyles.badgeText]} >{parseFloat(item.price).toLocaleString("vi-VN")} VNĐ/Ngày</Text>
                        </View>
                    </View>
                </View>
            )}
            left={() => (
                <Image source={{ uri: item.image }} style={MyStyles.avatar} />
            )}
        />
    );

    return (
        <>
            <Searchbar 
                placeholder="Tìm phòng..." 
                value={q} 
                onChangeText={setQ} 
                style={{ margin: 10, marginBottom: 0, backgroundColor: "#e0e0e0" }}
            />
            <View style={[MyStyles.row, MyStyles.padding, MyStyles.alignItems]}>
                <TextInput
                    value={minPrice}
                    onChangeText={setMinPrice}
                    mode="outlined"
                    placeholder="VNĐ"
                    keyboardType="numeric"
                    style={{ flex: 1, backgroundColor: "#e0e0e0" }}
                />

                <View style={{marginHorizontal: 2}} ><Icon source="arrow-expand-horizontal" size={20} /></View>

                <TextInput
                    value={maxPrice}
                    onChangeText={setMaxPrice}
                    mode="outlined"
                    placeholder="VNĐ"
                    keyboardType="numeric"
                    style={{ flex: 1, backgroundColor: "#e0e0e0" }}
                />

                <IconButton
                    icon="cash-multiple"
                    size={35}
                    onPress={() => {
                        setFilterMinPrice(minPrice);
                        setFilterMaxPrice(maxPrice);
                    }}
                />
            </View>

            <FlatList
                data={rooms}
                keyExtractor={item => item.id.toString()}
                renderItem={renderItem}
                onEndReachedThreshold={0.5}
                onEndReached={loadMore}
                ListFooterComponent={
                    loading && (
                        <ActivityIndicator size="large" style={{ margin: 10 }} />
                    )
                }
            />
        </>
    );
};

export default RoomTypes;
