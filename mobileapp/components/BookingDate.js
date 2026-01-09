import { useEffect, useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text, IconButton, TextInput, Button } from "react-native-paper";
import MyStyles from "../styles/MyStyles";
import { Calendar } from "react-native-calendars";
import APIs, { endpoints } from "../utils/APIs";

const BookingDate = (props) => {
    const [checkIn, setCheckIn] = useState(new Date(new Date().setDate(new Date().getDate() + 1)));
    const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 2)));
    const [type, setType] = useState(null);
    const [showDate, setShowDate] = useState(false);
    const [numberRooms, setNumberRooms] = useState(0);
    const [dateBusy, setDateBusy] = useState({});
    const [count, setCount] = useState(1);
    const MIN = 1;
    const MAX = numberRooms;

    const getDate = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${year}-${month}-${day}`
    }

    const formatDateVN = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }

    const loadRooms = async () => {
        const res = await APIs.get(`${endpoints["rooms"](props.typeId)}?check_in=${getDate(checkIn)}&check_out=${getDate(checkOut)}`);
        setNumberRooms(res.data.count);
        props.setNumberRooms(res.data.count);
        console.log(res.data.count);
    }

    const loadDateBusy = async () => {
        const res = await APIs.get(endpoints["date_busy"](props.typeId));
        const date = {};
        res.data.date_busy.forEach(d => {
            date[d] = { disabled: true, disableTouchEvent: true, color: '#eeeeee' }
        })
        setDateBusy(date); 
    }

    const openSetDate = (type) => {
        setType(type);
        setShowDate(!showDate);
    };

    const onDayPress = (day) => {
        const selectedDate = new Date(day.dateString);
        if (type === "checkin") {
            setCheckIn(selectedDate);
            props.setCheckIn(selectedDate);
            if (selectedDate >= checkOut) {
                const nextDay = new Date(selectedDate);
                nextDay.setDate(nextDay.getDate() + 1);
                setCheckOut(nextDay);
                props.setCheckOut(nextDay);
            }
        } 
        else if (type === "checkout") {
            if (selectedDate <= checkIn)
                return;
            setCheckOut(selectedDate);
            props.setCheckOut(selectedDate);
        }

        setShowDate(false);
    };

    useEffect(() => {
        loadRooms();
        loadDateBusy();
        props.setUpdateDate(false);
    }, [checkIn, checkOut, props.updateDate]);



    return (
        <View style={{backgroundColor: "#fff"}}>
            <View style={[MyStyles.padding, { paddingBottom: 0 }]}>
                <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1976D2" }}>Loại phòng: {props.name}</Text>
            </View>
            <View style={[MyStyles.padding, { gap: 16 }, MyStyles.row]}>
                <TouchableOpacity
                    onPress={() => openSetDate("checkin")}
                    style={[MyStyles.row, MyStyles.alignItems, MyStyles.flex, MyStyles.justifyContent, MyStyles.borderRadius, MyStyles.padding, { backgroundColor: "#e0e0e0" }]}
                >
                    <IconButton icon="calendar-check" size={28} />
                    <View>
                        <Text style={{ fontSize: 14, color: "#555" }}>Check-in</Text>
                        <Text style={{ fontWeight: "600", fontSize: 16 }}> {formatDateVN(checkIn)}</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => openSetDate("checkout")}
                    style={[MyStyles.row, MyStyles.alignItems, MyStyles.flex, MyStyles.justifyContent, MyStyles.borderRadius, MyStyles.padding, { backgroundColor: "#e0e0e0" }]}
                >
                    <IconButton icon="calendar-range" size={28} />
                    <View>
                        <Text style={{ fontSize: 14, color: "#555" }}>Check-out</Text>
                        <Text style={{ fontWeight: "600", fontSize: 16 }}> {formatDateVN(checkOut)}</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {showDate && (
            <View style={{ marginHorizontal: 16, marginTop: 8 }}>
                <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>Chọn ngày {type === "checkin" ? "nhận phòng" : "trả phòng"}</Text>
                <Calendar markedDates={dateBusy} onDayPress={onDayPress} minDate={type === "checkout" ? getDate(checkIn) : getDate(new Date(new Date().setDate(new Date().getDate() + 1)))}/>
            </View>
            )}

            {numberRooms > 0 ? 
                (<View style={[MyStyles.row, MyStyles.alignItems, MyStyles.padding, MyStyles.gap]}>
                    <View style={[MyStyles.alignItems, MyStyles.row, {paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: "#E8F5E9", flex: 1, marginTop: 18 }]}>
                        <IconButton icon="check-circle" size={22} iconColor="#2E7D32" />
                        <View style={{ flex: 1, marginLeft: 4 }}>
                            <Text style={{ fontSize: 11, color: "#43A047", fontWeight: '600', textTransform: 'uppercase' }}>Tình trạng phòng</Text>
                            <Text style={{ fontSize: 15, fontWeight: "700", color: "#1B5E20" }}>Còn {numberRooms} phòng trống</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={[{ fontSize: 13, color: "#666", marginBottom: 4, fontWeight: '500' }]}>Chọn số phòng</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#e0e0e0', borderRadius: 20, paddingHorizontal: 4 }}>
                            <IconButton
                                icon="minus"
                                mode="contained"
                                style={{ backgroundColor: "transparent" }}
                                iconColor={count > MIN ? "#1976D2" : "#BDBDBD"}
                                size={18}
                                onPress={() => { if (count > MIN) {
                                    props.setCount(count - 1);
                                    setCount(count - 1);
                                } }}
                            />
                            <Text style={{ marginHorizontal: 12, fontSize: 16, fontWeight: '700', color: '#333' }}>{count}</Text>
                            <IconButton
                                icon="plus"
                                mode="contained"
                                style={{ backgroundColor: "transparent" }}
                                iconColor={count < MAX ? "#1976D2" : "#BDBDBD"}
                                size={18}
                                onPress={() => { if (count < MAX) {
                                    props.setCount(count + 1);
                                    setCount(count + 1);
                                } }}
                            />
                        </View>
                    </View>
                </View>
                )
                :
                (<View style={[MyStyles.alignItems, MyStyles.row, MyStyles.padding, {borderRadius: 12, backgroundColor: "#FFF5F5", borderWidth: 1, borderColor: "#FFCDD2" }]}>
                    <IconButton icon="close-circle" size={22} iconColor="#D32F2F" style={{ margin: 0 }} />
                    <View style={{ flex: 1, marginLeft: 8 }}>
                        <Text style={{ fontSize: 11, color: "#E53935", fontWeight: '600', textTransform: 'uppercase' }}>Tình trạng phòng</Text>
                        <Text style={{ fontSize: 15, fontWeight: "700", color: "#C62828" }}>Khoảng thời gian này đã hết phòng</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default BookingDate;
