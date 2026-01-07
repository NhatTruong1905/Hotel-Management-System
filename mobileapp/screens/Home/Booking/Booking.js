import { ScrollView, StyleSheet, View } from "react-native"
import BookingDate from "../../../components/BookingDate";
import { useEffect, useState } from "react";
import BookingService from "../../../components/BookingServices";
import CustomerForm from "../../../components/CustomerForm";
import { Button, Text } from "react-native-paper";
import MyStyles from "../../../styles/MyStyles";


const Booking = ({ route }) => {
    const [checkIn, setCheckIn] = useState(new Date(new Date().setDate(new Date().getDate() + 1)));
    const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 2)));
    const [selectedServices, setSelectedServices] = useState([]);
    const [numberRooms, setNumberRooms] = useState(0);
    const [totalPriceService, setTotalPriceService] = useState(0);
    const [customer, setCustomer] = useState({
        fullname: "",
        phone: "",
        email: ""
    })

    useEffect(() => {
        
    }, [numberRooms, totalPriceService])

    return (
        <>
            <ScrollView>
                <BookingDate typeId={route.params.typeId} setNumberRooms={setNumberRooms} setCheckIn={setCheckIn} setCheckOut={setCheckOut} />
                <BookingService setTotalPriceService={setTotalPriceService} setSelectedServices={setSelectedServices} />
                <CustomerForm setCustomer={setCustomer} />
                <View style={[MyStyles.padding]}>
                    <Text style={{ fontWeight: 'bold', color: '#1976D2', fontSize: 20, marginBottom: 10 }}>Tổng tiền: {(route.params.price + totalPriceService).toLocaleString()} VNĐ</Text>
                    <Button style={[MyStyles.padding, {marginBottom: 25}]} labelStyle={{ fontWeight: 700, fontSize: 15 }} mode="contained" buttonColor="#1A237E">ĐẶT PHÒNG NGAY</Button>
                </View>
            </ScrollView>
        </>
    )
}

export default Booking;