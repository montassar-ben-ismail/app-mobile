import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text,View } from "react-native";
import AccountList from "./Home/AccountList"
import Forum from "./Home/Forum"
import MyAccount from "./Home/MyAccount";

const Tab= createBottomTabNavigator();

export default function Home(props){
    const UserID=props.route.params.UserID

    return(
        <Tab.Navigator>
            <Tab.Screen initialParams={{UserID:UserID}} component={AccountList} name="AccountList"></Tab.Screen>
            <Tab.Screen component={Forum} name="Forum"></Tab.Screen>
            <Tab.Screen initialParams={{UserID:UserID}} component={MyAccount} name="MyAccount" ></Tab.Screen>
        </Tab.Navigator>
    )
}