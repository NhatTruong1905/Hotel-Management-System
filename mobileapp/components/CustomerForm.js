import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import MyStyles from "../styles/MyStyles";

const CustomerForm = (props) => {
    const [customer, setCustomer] = useState({
        full_name: '',
        phone: '',
        email: '',
    });

    const updateInput = (field, value) => {
        props.setCustomer({...customer, [field]: value})
        setCustomer({ ...customer, [field]: value });
    };

    const isEmailValid = () => {
        return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(customer.email.toLowerCase());
    };

    const isPhoneValid = () => {
        return /^(01|02|03|04|05|06|07|08|09)\d{8}$/.test(customer.phone);
    }

    useEffect(() => {
        console.log(props.errMsg);
    }, [props.errMsg])

    return (
        <View style={[MyStyles.padding, { backgroundColor: '#fff' }]}>
            {props.errMsg && (
            <View style={{ paddingHorizontal: 16 }}>
                <Text style={{ color: "#D32F2F", fontSize: 13, fontWeight: '500' }}>Vui lòng kiểm tra lại thông tin!</Text>
            </View>
            )}
            <Text style={[MyStyles.fontWeight, {fontSize: 15, margin: 5}]}>Thông tin khách hàng</Text>
            
            <TextInput
                label="Họ và tên"
                value={customer.fullname}
                onChangeText={text => updateInput('full_name', text)}
                mode="outlined"
                left={<TextInput.Icon icon="account" />}
                style={{marginBottom: 5, backgroundColor: "#fff"}}
            />

            <View>
                <TextInput
                    label="Số điện thoại"
                    value={customer.phone}
                    onChangeText={text => updateInput('phone', text)}
                    mode="outlined"
                    keyboardType="phone-pad"
                    left={<TextInput.Icon icon="phone" />}
                    style={{marginBottom: 5, backgroundColor: "#fff"}}
                    error={customer.phone.length > 0 && !isPhoneValid()}
                />
            </View>

            <View>
                <TextInput
                    label="Email"
                    value={customer.email}
                    onChangeText={text => updateInput('email', text)}
                    mode="outlined"
                    keyboardType="email-address"
                    left={<TextInput.Icon icon="email" />}
                    style={{marginBottom: 5, backgroundColor: "#fff"}}
                    error={customer.email.length > 0 && !isEmailValid()}
                />
            </View>
        </View>
    );
};

export default CustomerForm;