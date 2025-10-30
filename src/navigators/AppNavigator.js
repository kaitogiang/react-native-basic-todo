import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import TodoList from '../screens/todoList/TodoList';
import Menu from '../screens/menu/Menu';
import CalendarScreen from '../screens/celendar/celendar';
import MoreScreen from '../screens/more/more';
import {Colors} from '../theme/Variable';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7A12FF',
        tabBarStyle: {backgroundColor: Colors.midnightBlue},
      }}>
      <Tab.Screen name="Menu" component={Menu} />
      <Tab.Screen name="Todos" component={TodoList} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
