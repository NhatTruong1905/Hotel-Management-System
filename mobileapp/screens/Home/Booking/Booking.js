import { FlatList, StyleSheet, View, RefreshControl } from "react-native"
import BookingDate from "../../../components/BookingDate";
import { useEffect, useState } from "react";
import BookingService from "../../../components/BookingServices";
import CustomerForm from "../../../components/CustomerForm";
import { Button, Text, TextInput } from "react-native-paper";
import MyStyles from "../../../styles/MyStyles";
import APIs, { authAPIs, endpoints } from "../../../utils/APIs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";


const Booking = ({ route }) => {
    const [checkIn, setCheckIn] = useState(new Date(new Date().setDate(new Date().getDate() + 1)));
    const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 2)));
    const [selectedServices, setSelectedServices] = useState([]);
    const [numberRooms, setNumberRooms] = useState(1);
    const [count, setCount] = useState(1);
    const [totalPriceService, setTotalPriceService] = useState(0);
    const [errMsg, setErrMsg] = useState(false)
    const [customer, setCustomer] = useState({
        full_name: "",
        phone: "",
        email: "",
    })
    const [specialRequest, setSpecialRequest] = useState("");
    const [loading, setLoading] = useState(false);
    const [updateDate, setUpdateDate] = useState(false);
    const nav = useNavigation();

    const getDate = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    const formatDateVN = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }

    const isEmailValid = () => {
        return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(customer.email.toLowerCase());
    };

    const isPhoneValid = () => {
        return /^(01|02|03|04|05|06|07|08|09)\d{8}$/.test(customer.phone);
    }

    const validate = () => {
        if (customer.full_name.length <= 0 || customer.email.length <= 0 || customer.phone.length <= 0) {
            setErrMsg(true);
            return false;
        }
        if (!isEmailValid()) {
            setErrMsg(true);
            return false;
        }
        if (!isPhoneValid()) {
            setErrMsg(true);
            return false;
        }
        setErrMsg(false);
        return true;
    }

    const save = async () => {
        if (!validate())
            return;
        setLoading(true)
        const data = {
            "roomTypeId": route.params.typeId,
            "roomTypePrice": route.params.price,
            "checkIn": getDate(checkIn),
            "checkOut": getDate(checkOut),
            "numberRooms": count,
            "services": selectedServices,
            "customer": customer,
            "specialRequest": specialRequest
        }

        try {
            const token = await AsyncStorage.getItem("token");
            if (token) {
                const res = await authAPIs(token).post(endpoints["bookings"], data);
                console.log(res.data);
                nav.navigate('MainTabs', { screen: 'MyBooking' });
            }
        }
        catch (ex) {
            if (ex.response.data) {
                if (ex.response.data.id === "no_rooms") {
                    Alert.alert("Thông báo hết phòng",
                        `Rất tiếc, phòng bạn chọn đã hết từ ngày ${formatDateVN(checkIn)} đến ${formatDateVN(checkOut)} do có người vừa hoàn tất giữ chỗ hoặc thanh toán.`,
                        [{ text: "Tìm phòng khác" }, { text: "Đã hiểu"}]
                    );
                }
                else {
                    Alert.alert("Thông báo Lỗi hệ thống", "vui lòng thử lại sau!");
                }
                console.log(ex.response.data);
            }
            else {
                Alert.alert("Thông báo Lỗi hệ thống, vui lòng thử lại sau!");
                console.log(ex);
            }
            console.log(ex);
        }
        finally {
            setLoading(false);
        }
        
    }

    useEffect(() => {
    
    }, [numberRooms, totalPriceService])

    return (
        <FlatList
            data={[]}
            renderItem={null}
            ListHeaderComponent={
                <>
                    <BookingDate setUpdateDate={setUpdateDate} updateDate={updateDate} setCount={setCount} name={route.params.name} typeId={route.params.typeId} setNumberRooms={setNumberRooms} setCheckIn={setCheckIn} setCheckOut={setCheckOut} />
                    <BookingService setTotalPriceService={setTotalPriceService} setSelectedServices={setSelectedServices} />
                    <CustomerForm errMsg={errMsg} setCustomer={setCustomer} />
                    <View style={[MyStyles.padding]}>
                        <TextInput
                            label="Yêu cầu đặc biệt (không bắt buộc)"
                            value={specialRequest}
                            onChangeText={setSpecialRequest}
                            mode="outlined"
                            multiline={true}
                            numberOfLines={4}
                            left={<TextInput.Icon icon="comment-text-outline" />}
                            style={{ marginBottom: 5, backgroundColor: "#fff", minHeight: 100 }}
                        />
                    </View>
                    <View style={[MyStyles.padding]}>
                        {numberRooms > 0 ?
                        (
                        <>
                        <Text style={{ fontWeight: 'bold', color: '#1976D2', fontSize: 20, marginBottom: 10 }}>Tổng tiền: {(route.params.price * count * Math.max(1, Math.ceil(Math.abs(new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))) + totalPriceService).toLocaleString()} VNĐ</Text>
                        <Button loading={loading} disabled={loading} onPress={() => {save(); setUpdateDate(true)}} style={[MyStyles.padding, {marginBottom: 25}]} labelStyle={{ fontWeight: 700, fontSize: 15 }} mode="contained" buttonColor="#1A237E">ĐẶT PHÒNG NGAY</Button>
                        </>
                        )
                        :
                        (
                        <Button disabled={true} style={[MyStyles.padding, {marginBottom: 25}]} labelStyle={{ fontWeight: 700, fontSize: 15 }} mode="contained" buttonColor="#9E9E9E">ĐẶT PHÒNG NGAY</Button>
                        )
                        }
                    </View>
                </>
            }
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={() => setUpdateDate(true)}
                />
            }
        />
    )
}

export default Booking;