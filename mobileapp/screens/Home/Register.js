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
        icon: "text"
    }, {
        title: "Họ",
        field: "last_name",
        icon: "text"
    }, {
        title: "Tên đăng nhập",
        field: "username",
        icon: "text"
    }, {
        title: "Mật khẩu",
        field: "password",
        icon: "eye",
        secureTextEntry: true
    }, {
        title: "Xác nhận mật khẩu",
        field: "confirm",
        icon: "eye",
        secureTextEntry: true
    }, {
        title: "Số điện thoại",
        field: "phone",
        icon: "text"
    }, {
        title: "Email",
        field: "email",
        icon: "text"
    }, {
        title: "Địa chỉ",
        field: "address",
        icon: "text"
    }]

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
        const phoneIndex = /^[0-9]+$/;
        if (!phoneIndex.test(user.phone) || user.phone.length < 10) {
            setErrMsg("Số điện thoại không hợp lệ");
            return false;
        }

        // Source - https://stackoverflow.com/a
        // Posted by John Rutherford, modified by community. See post 'Timeline' for change history
        // Retrieved 2026-01-06, License - CC BY-SA 4.0
        const validateEmail = (email) => {
            return String(email)
                .toLowerCase()
                .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                );
        };
        if (!validateEmail(user.email)) {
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
        <View style={[MyStyles.container, { justifyContent: "center" }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Card style={{ margin: 16, padding: 16 }}>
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
                            />
                        ))}

                        <View style={{ alignItems: "center", marginVertical: 16 }}>
                            {user.avatar ? (
                                <Image source={{ uri: user.avatar.uri }}style={[MyStyles.avatarCustomer,{ marginBottom: 8 }]}/>
                            ) 
                            : 
                            (
                                <IconButton icon="account-circle" size={80} onPress={pickImage}/>
                            )}

                            <Button mode="outlined" icon="image" onPress={pickImage}>Chọn ảnh đại diện</Button>
                        </View>

                        <Button
                            loading={loading}
                            disabled={loading}
                            icon="account-plus"
                            mode="contained"
                            style={{ marginTop: 8, paddingVertical: 6 }}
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