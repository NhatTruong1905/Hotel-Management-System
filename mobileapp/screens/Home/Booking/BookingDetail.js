import React, { useState } from "react";
import { View, ScrollView, Modal, ActivityIndicator, Alert } from "react-native";
import { Text, Divider, Button } from "react-native-paper";
import MyStyles from "../../../styles/MyStyles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPIs, endpoints } from "../../../utils/APIs";
import { useNavigation } from "@react-navigation/native";
import { WebView } from 'react-native-webview';

const RETURN_URL_CHECK = "payments/vnpay-return"

const BookingDetail = ({ route }) => {
    const data = route.params.data;
    const totalDay = Math.max(1, Math.ceil(Math.abs(new Date(data.check_out) - new Date(data.check_in)) / (1000 * 60 * 60 * 24)));
    const price_rooms = data.booking_rooms[0].price_room * data.booking_rooms.length * totalDay;
    const price_services = data.booking_services?.reduce((sum, current) => sum + current.price_service, 0) || 0;
    const totalAmount = price_rooms + price_services

    const nav = useNavigation();
    const [showGateway, setShowGateway] = useState(false);
    const [paymentUrl, setPaymentUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    const initiatePayment = async () => {
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem("token");
            console.log(data)
            const res = await authAPIs(token).post(endpoints["payments"], {
                booking_id: data.id,
                amount: totalAmount
            });

            if (res.data && res.data.payment_url) {
                setPaymentUrl(res.data.payment_url);
                setShowGateway(true);
            } else {
                Alert.alert("Lỗi", "Không lấy được link thanh toán. Vui lòng thử lại.");
            }
        } catch (err) {
            console.error("Payment Error:", err);
            Alert.alert("Lỗi", "Có lỗi khi kết nối cổng thanh toán.");
        } finally {
            setLoading(false);
        }
    }

    const handleNavigationStateChange = (navState) => {
        const { url } = navState;

        if (url && url.includes(RETURN_URL_CHECK)) {
            setShowGateway(false);

            if (url.includes('vnp_ResponseCode=00')) {
                Alert.alert("Thành công", "Thanh toán thành công!", [
                    {
                        text: "OK",
                        onPress: () => {
                            nav.navigate('MainTabs', { screen: 'MyBooking' });
                        }
                    }
                ]);
            } else {
                Alert.alert("Thất bại", "Giao dịch bị hủy hoặc lỗi.", [
                    { text: "Đóng" }
                ]);
            }
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView contentContainerStyle={[MyStyles.padding, { paddingTop: 60, paddingBottom: 120 }]}>
                <View style={{ gap: 6, marginBottom: 20 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 18 }}>Trạng thái: {data.status}</Text>
                    <Text>Ngày tạo: {data.created_date}</Text>
                    <Text>Khách hàng: {data.customer.full_name}</Text>
                    <Text>Số điện thoại: {data.customer.phone}</Text>
                    <Text>Email: {data.customer.email}</Text>
                    <View style={{ flexDirection: 'row', marginTop: 10 }}>
                        <Text style={{ flex: 1 }}>Check-in: {data.check_in}</Text>
                        <Text style={{ flex: 1 }}>Check-out: {data.check_out}</Text>
                    </View>
                </View>

                <Divider style={{ marginVertical: 10 }} />

                <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>PHÒNG:</Text>
                {data.booking_rooms?.map((room, index) => (
                    <View key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 15, color: '#333' }}>{room.name}</Text>
                            <Text style={{ fontSize: 12, color: '#666' }}>Thời gian: {totalDay} ngày</Text>
                        </View>
                        <Text style={{ fontWeight: '600', fontSize: 15 }}>{totalDay} x {room.price_room.toLocaleString()} = {(totalDay * room.price_room).toLocaleString()} VNĐ</Text>
                    </View>
                ))}

                <Divider style={{ marginVertical: 10 }} />

                <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>DỊCH VỤ:</Text>
                {data.booking_services?.map((service, index) => (
                    <View key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                        <Text>{service.name}</Text>
                        <Text style={{ fontWeight: '600', fontSize: 15 }}>{service.price_service.toLocaleString()} VNĐ</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={{
                padding: 20,
                borderTopWidth: 1,
                borderColor: '#eee',
                backgroundColor: '#fff'
            }}>

                {data.status_id === 1 ?
                    (
                        <>
                            <Text style={{ fontWeight: 'bold', color: '#1976D2', fontSize: 20, marginBottom: 10 }}>Tổng tiền: {(price_rooms + price_services).toLocaleString()}  VNĐ</Text>
                            <Button loading={loading} disabled={loading} onPress={initiatePayment} style={[MyStyles.padding, { marginBottom: 25 }]} labelStyle={{ fontWeight: 700, fontSize: 15 }} mode="contained" buttonColor="#1A237E">Thanh toán ngay</Button>
                        </>
                    )
                    :
                    (<View style={{ alignItems: 'center', marginBottom: 25, padding: 10 }}>
                        <Text style={{ fontWeight: '700', fontSize: 16, color: '#2e7d32' }}>
                            ĐÃ THANH TOÁN: {(price_rooms + price_services).toLocaleString()}  VNĐ
                        </Text>
                    </View>
                    )
                }
            </View>

            <Modal
                visible={showGateway}
                onRequestClose={() => setShowGateway(false)}
                animationType="slide"
            >
                <View style={{ flex: 1, paddingTop: 40 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 10, backgroundColor: '#eee', alignItems: 'center' }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Cổng thanh toán VNPay</Text>
                        <Button onPress={() => setShowGateway(false)}>Hủy</Button>
                    </View>

                    {paymentUrl ? (
                        <WebView
                            source={{ uri: paymentUrl }}
                            onNavigationStateChange={handleNavigationStateChange}
                            startInLoadingState={true}
                            renderLoading={() => <ActivityIndicator size="large" color="#1A237E" style={{ marginTop: 50 }} />}
                        />
                    ) : (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#1A237E" />
                        </View>
                    )}
                </View>
            </Modal>
        </View>
    );
};

export default BookingDetail;