import { useEffect, useState } from "react";
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import { List, Checkbox, Divider, ActivityIndicator } from "react-native-paper";
import APIs, { endpoints } from "../utils/APIs";
import MyStyles from "../styles/MyStyles";

const BookingService = (props) => {
    const [services, setServices] = useState([]);
    const [selectedServices, setSelectedServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPrice, setTotalPrice] = useState(0)

    const loadService = async () => {
        try {
            const res = await APIs.get(endpoints["services"]);
            setServices(res.data);
        } catch (ex) {
            console.error(ex);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadService();
    }, []);

    const toggleService = (serviceId, price) => {
        if (selectedServices.some(service => service.id === serviceId)) {
            props.setSelectedServices(selectedServices.filter(service => service.id !== serviceId))
            setSelectedServices(selectedServices.filter(service => service.id !== serviceId));
            props.setTotalPriceService(totalPrice - price);
            setTotalPrice(totalPrice - price);
        }
        else {
            props.setSelectedServices([...selectedServices, {"id": serviceId, "price": price}]);
            setSelectedServices([...selectedServices, {"id": serviceId, "price": price}]);
            props.setTotalPriceService(totalPrice + price);
            setTotalPrice(totalPrice + price);
        }
    };

    if (loading) return <ActivityIndicator style={{ marginTop: 20 }} />;

    return (
        <View>
            <View style={MyStyles.padding}>
                <Text>Dịch vụ đi kèm</Text>
                <Text >Chọn thêm các dịch vụ để trải nghiệm tốt hơn</Text>
            </View>

            <ScrollView style={{ maxHeight: 260, backgroundColor: "white" }}>
                {services.map((s) => {
                    const isSelected = selectedServices.some(service => service.id === s.id);
                    return (
                        <View key={s.id}>
                            <TouchableOpacity onPress={() => toggleService(s.id, s.price)}>
                                <List.Item
                                    title={s.name}
                                    titleStyle={{ fontWeight: '600', color: isSelected ? '#1976D2' : 'black' }}
                                    description={`${s.price.toLocaleString()} VNĐ`}
                                    right={() => (<Checkbox status={isSelected ? 'checked' : 'unchecked'} color="#1976D2"/>)}
                                />
                            </TouchableOpacity>
                            <Divider />
                        </View>
                    );
                })}
            </ScrollView>
            <View style={{ alignItems: 'center', paddingVertical: 5 }}>
                <Text style={{ fontSize: 10, color: '#999' }}>Cuộn để xem thêm dịch vụ</Text>
            </View>
            
            {selectedServices.length > 0 && (
                <View style={[MyStyles.padding, { backgroundColor: '#F5F5F5' }]}>
                    <Text style={{ fontWeight: 'bold', color: '#1976D2' }}>Đã chọn {selectedServices.length} dịch vụ: {totalPrice.toLocaleString()} VNĐ</Text>
                </View>
            )}
        </View>
    );
};


export default BookingService;