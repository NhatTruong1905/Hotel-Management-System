import { Image, ScrollView, Text, View } from "react-native"
import MyStyles from "../../styles/MyStyles"
import { Button, Card, HelperText, IconButton, TextInput } from "react-native-paper"
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import APIs, { endpoints } from "../../utils/APIs";
import { useNavigation } from "@react-navigation/native";

const Register = () => {
    const info = [{
        title: "Tên",
        field: "first_name",
        icon: "account-outline",
        keyboardType: "default"
    }, {
        title: "Họ",
        field: "last_name",
        icon: "account-child-outline",
        keyboardType: "default"
    }, {
        title: "Tên đăng nhập",
        field: "username",
        icon: "at",
        keyboardType: "default",
    }, {
        title: "Mật khẩu",
        field: "password",
        icon: "lock-outline",
        secureTextEntry: true,
        keyboardType: "default"
    }, {
        title: "Xác nhận mật khẩu",
        field: "confirm",
        icon: "lock-check-outline",
        secureTextEntry: true,
        keyboardType: "default"
    }, {
        title: "Số điện thoại",
        field: "phone",
        icon: "phone-outline",
        keyboardType: "phone-pad"
    }, {
        title: "Email",
        field: "email",
        icon: "email-outline",
        keyboardType: "email-address",
        autoCapitalize: "none"
    }, {
        title: "Địa chỉ",
        field: "address",
        icon: "map-marker-outline",
        keyboardType: "default"
    }];

    const [user, setUser] = useState({})
    const [errMsg, setErrMsg] = useState()
    const nav = useNavigation()
    const [loading, setLoading] = useState(false);

    const pickImage = async () => {
        let { status } =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert("Permissions denied!");
        } else {
            const result = await ImagePicker.launchImageLibraryAsync();
            if (!result.canceled) {
                setUser({ ...user, "avatar": result.assets[0] })
            }
        }
    }

    const validate = () => {
        for (let i of info) {
            if (!user[i.field]) {
                setErrMsg(`Vui lòng nhập ${i.title}`);
                return false;
            }
        }

        if (!user.password || user.password !== user.confirm || !user.confirm) {
            setErrMsg("Mật khẩu không khớp")
            return false
        }

        const isPhoneValid = () => {
            return /^(01|02|03|04|05|06|07|08|09)\d{8}$/.test(user.phone);
        }
        if (!isPhoneValid(user.phone)) {
            setErrMsg("Số điện thoại không hợp lệ");
            return false;
        }

        const isEmailValid = () => {
            return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(user.email.toLowerCase());
        };
        if (!isEmailValid(user.email)) {
            setErrMsg("Email không hợp lệ");
            return false;
        }

        if (user.username.includes(' ')) {
            setErrMsg("Tên đăng nhập không được chứa khoảng trắng");
            return false;
        }

        setErrMsg(null)
        return true
    }

    const register = async () => {
        if (validate() === true) {
            try {
                setLoading(true)
                let form = new FormData()

                for (let key in user) {
                    if (key !== 'confirm') {
                        if (key === 'avatar') {
                            form.append(key, {
                                uri: user.avatar.uri,
                                name: user.avatar.filename,
                                type: "image/jpeg"
                            })
                        } else {
                            form.append(key, user[key])
                        }
                    }
                }
                console.info(form)
                let res = await APIs.post(endpoints['register'], form, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                })

                if (res.status === 201) {
                    nav.navigate('Login')
                } else {
                    setErrMsg("Đăng ký thất bại! Thử lại sau")
                }
            } catch (ex) {
                console.log(ex);
                if (ex.response) {
                    if (ex.response.status === 400) {
                        if (ex.response.data.username) {
                            setErrMsg("Username bị trùng! Nhập username khác");
                        }
                        else {
                            setErrMsg("Dữ liệu nhập vào không hợp lệ!");
                        }
                    }
                    else if (ex.response.status === 500) {
                        setErrMsg("Lỗi hệ thống! Vui lòng thử lại sau.");
                    }
                } else {
                    setErrMsg("Lỗi mạng!")
                }
            } finally {
                setLoading(false)
            }
        }
    }

    return (
        <View style={[MyStyles.container, MyStyles.justifyContent]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Card style={{ margin: 16, padding: 16, backgroundColor: "#f8f8f8ff" }}>
                    <Card.Content>

                        <Text variant="headlineMedium" style={{ textAlign: "center", marginBottom: 20 }}>ĐĂNG KÝ</Text>

                        <HelperText type="error" visible={!!errMsg}>
                            {errMsg}
                        </HelperText>

                        {info.map(i => (
                            <TextInput
                                key={i.field}
                                mode="outlined"
                                style={{ marginBottom: 12 }}
                                value={user[i.field]}
                                onChangeText={t =>
                                    setUser({ ...user, [i.field]: t })
                                }
                                label={i.title}
                                secureTextEntry={i.secureTextEntry}
                                left={<TextInput.Icon icon={i.icon} />}
                                keyboardType={i.keyboardType}
                            />
                        ))}

                        <View style={{ alignItems: "center", marginVertical: 16 }}>
                            {user.avatar ? (
                                <Image source={{ uri: user.avatar.uri }} style={[MyStyles.avatarCustomer, { marginBottom: 8 }]} />
                            )
                                :
                                (
                                    <IconButton icon="account-circle" size={80} onPress={pickImage} />
                                )}

                            <Button textColor="#1976D2" mode="outlined" icon="image" onPress={pickImage}>Chọn ảnh đại diện</Button>
                        </View>

                        <Button
                            loading={loading}
                            disabled={loading}
                            icon="account-plus"
                            mode="contained"
                            style={{ marginTop: 8, paddingVertical: 6, backgroundColor: "#1976D2" }}
                            onPress={register}
                        >
                            Đăng ký
                        </Button>

                    </Card.Content>
                </Card>
            </ScrollView>
        </View>
    )
}

export default Register