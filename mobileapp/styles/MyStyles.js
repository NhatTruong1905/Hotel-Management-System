const { StyleSheet } = require("react-native");

export default StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 60
    },
    row: {
        flexDirection: "row",
        flexWrap: "wrap"
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 50
    },
    padding: {
        padding: 10
    },
    margin: {
        margin: 8
    },
    marginText: {
        margin: 2
    },
    marginTop: {
        marginTop: 10
    },
    fontWeight: {
        fontWeight: "bold"
    },
    textBold: {
        fontWeight: "bold"
    },
    gap: {
        gap: 8
    },
    alignItems: {
        alignItems: "center"
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "blue",
        alignSelf: "center"
    }, avatarCustomer: {
        width: 80,
        height: 80,
        borderRadius: 50
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: "white"
    },
    badgeText: {
        fontWeight: "600",
        fontSize: 13
    },
    price: {
        fontWeight: "bold",
        fontSize: 16
    },
    section: {
        backgroundColor: "#fff",
        margin: 10,
        padding: 12,
        borderRadius: 10
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8
    },

    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    roomImage: {
        width: "100%",
        height: 180,
        borderRadius: 10,
        marginBottom: 10
    },

    roomName: {
        fontSize: 18,
        fontWeight: "bold",
        flex: 1
    },

    roomPrice: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#E53935"
    },

    subText: {
        fontSize: 13,
        color: "#666",
        marginTop: 4
    },

    dateContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8
    },

    dateBox: {
        flex: 1,
        padding: 10,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        marginHorizontal: 4
    },

    label: {
        fontSize: 12,
        color: "#777"
    },

    dateText: {
        fontSize: 15,
        fontWeight: "bold",
        marginTop: 4
    },

    serviceItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10
    },

    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: "#555",
        borderRadius: 4,
        marginRight: 10
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
        marginBottom: 10
    },

    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        borderTopWidth: 1,
        borderColor: "#eee",
        backgroundColor: "#fff"
    },

    totalAmount: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2E7D32"
    },

    btnConfirm: {
        backgroundColor: "#1976D2",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8
    },

    btnText: {
        color: "#fff",
        fontWeight: "bold"
    }
})