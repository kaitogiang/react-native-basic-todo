import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import TodoList from '../screens/todoList/TodoList';
import Menu from '../screens/menu/Menu';
import CalendarScreen from '../screens/celendar/celendar';
import MoreScreen from '../screens/more/more';
import {Colors} from '../theme/Variable';
import CalendarIcon from '../assets/icon/calendar_icon';
import MenuIcon from '../assets/icon/menu_icon';
import MineIcon from '../assets/icon/mine_icon';
import TaskIcon from '../assets/icon/task_icon';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.white,
        tabBarInactiveTintColor: Colors.slateBlue,
        tabBarStyle: {backgroundColor: Colors.midnightBlue},
        tabBarIcon: ({color, size}) => {
          if (route.name === 'Menu') {
            return <MenuIcon stroke={color} />;
          } else if (route.name === 'Todos') {
            return <TaskIcon stroke={color} />;
          } else if (route.name === 'Calendar') {
            return <CalendarIcon stroke={color} />;
          } else {
            return <MineIcon stroke={color} />;
          }
        },
      })}>
      <Tab.Screen name="Menu" component={Menu} />
      <Tab.Screen name="Todos" component={TodoList} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
