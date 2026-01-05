import { ScrollView, Text, View } from "react-native"
import MyStyles from "../../styles/MyStyles"
import { Button, HelperText, TextInput } from "react-native-paper"
import APIs, { authAPIs, endpoints } from "../../utils/APIs"
import { useContext, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { UserContext } from "../../utils/contexts/UserContext"

const Login = () => {
    const info = [{
        title: "Tên đăng nhập",
        field: "username",
        icon: "text"
    }, {
        title: "Mật khẩu",
        field: "password",
        icon: "eye",
        secureTextEntry: true
    }]

    const [user, setUser] = useState({})
    const [errMsg, setErrMsg] = useState()
    const [loading, setLoading] = useState(false);
    const [, dispatch] = useContext(UserContext)

    const validate = () => {
        for (let i of info) {
            if (!user[i.field]) {
                setErrMsg(`Vui lòng nhập ${i.title}`);
                return false;
            }
        }

        if (!user.password) {
            setErrMsg("Mật khẩu không khớp")
            return false
        }

        if (user.username.includes(' ')) {
            setErrMsg("Tên đăng nhập không được chứa khoảng trắng");
            return false;
        }

        setErrMsg(null)
        return true
    }

    const login = async () => {
        console.log(user);
        if (validate() === true) {
            try {
                setLoading(true)
                console.info(user)

                let res = await APIs.post(endpoints['login'], {
                    "username": user.name,
                    "password": user.password,
                    // 'client_id': 'iC4R7nNaSrGI2kO61QzDxTHm8bqYjiYlCgnCdeS1',
                    // 'client_secret': 'mwLZecAIUZhVmbDS6D2q38UFP8KP0oMSfJcUhk5a3m0ZuGec2wR7Fcl16RjECuT0NZAhDZVpDEK1N5OYillMWj2mfg6UzZL48mqCh9lhEuiZr2DGamX4lDytRAn8MYhB',
                    'client_id': 'qgLsdlwhZGNlOb9NX5G2b95fAIS4ese43bDngiJ1',
                    'client_secret': 'LYIlj9LFBVL88zTSefQbGWbTDrEZy8zQEuE03GpmUtCclOqFqk1GqxgMzZU402TRnj517IyTt32uuvMVWFQpjPJJcS2F4JFuSDpEQajDOkC68iVd7vlD1po6ihw1XdWi',
                    'grant_type': 'password'
                })

                console.info(res.data)
                await AsyncStorage.setItem('token', res.data.access_token)

                setTimeout(async () => {
                    let userRes = await authAPIs(res.data.access_token).get(endpoints['current-user'])
                    console.info(userRes.data)

                    dispatch({
                        'type': 'login',
                        'payload': userRes.data
                    })
                }, 500)

            } catch (ex) {
                if (ex.response) {
                    if (ex.response.status === 400) {
                        setErrMsg("Username hoặc password không đúng")
                        console.error(ex.response.data)
                    }
                }
            } finally {
                setLoading(false)
            }
        }
    }

    return (
        <View style={MyStyles.padding}>
            <Text style={MyStyles.title}>ĐĂNG NHẬP</Text>
            <ScrollView>

                <HelperText type="error" visible={errMsg}>
                    {errMsg}
                </HelperText>

                {info.map(i => <TextInput key={i.field}
                    style={MyStyles.margin}
                    value={user[i.field]}
                    onChangeText={t => setUser({ ...user, [i.field]: t })}
                    label={i.title}
                    secureTextEntry={i.secureTextEntry}
                    right={<TextInput.Icon icon={i.icon} />}
                />)}

                <Button loading={loading} disabled={loading} icon="login" mode="contained" onPress={login}>Đăng nhập</Button>

            </ScrollView>
        </View>
    )
}

export default Login