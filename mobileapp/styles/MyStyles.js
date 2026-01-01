const { StyleSheet } = require("react-native");

export default StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 60
    },
    row : {
        flexDirection: "row",
        flexWrap: "wrap"
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 50
    },
    margin: {
        margin: 5
    }
})