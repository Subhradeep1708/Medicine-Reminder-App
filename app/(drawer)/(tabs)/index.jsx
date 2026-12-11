import { ScrollView, Text, View, TouchableOpacity, Alert } from "react-native";
import "../../../global.css";
import CircularProgressBar from '@/components/CircularProgressBar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from "@/constants/color";
import QuickActionCard from "@/components/QuickActionCard";
import MedicineComponent from "@/components/MedicineComponent";
import DrawerButton from "@/components/DrawerButton";
import useMedicineStore from "@/store/medicineStore";
import { useContext, useState } from "react";
import { ThemeContext } from "../../../utils/themeContext";
import NotificationModal from "@/components/NotificationModal";

import {
  requestNotificationPermissionsV2,
  scheduleTestNotificationV2,
} from "@/utils/notificationsV2";

const Home = () => {
  const { isDark } = useContext(ThemeContext);

  const medicines = useMedicineStore((state) => state.medicines);
  const toggleTaken = useMedicineStore((state) => state.toggleTaken);
  const notifications = useMedicineStore((state) => state.notifications);

  const [notificationModalVisible, setNotificationModalVisible] = useState(false);
  const [testingNotification, setTestingNotification] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const bgColor = isDark ? "#121212" : COLORS.background;
  const textColor = isDark ? "#fff" : "#141414";
  const cardBgColor = isDark ? "#1e1e1e" : "#f0f0f0";
  const topSectionBg = isDark ? "#1f451f" : "#16a34a";

  const totalDoses = medicines.length;
  const currentDoses = medicines.filter((med) => med.isTaken).length;

  // Temporary local notification test
  const handleTestNotification = async () => {
    if (testingNotification) return;

    try {
      setTestingNotification(true);

      const hasPermission = await requestNotificationPermissionsV2();

      if (!hasPermission) {
        Alert.alert(
          "Permission Required",
          "Please enable notification permission for RemindRx."
        );
        return;
      }

      const notificationId = await scheduleTestNotificationV2();

      if (notificationId) {
        Alert.alert(
          "Notification Scheduled",
          "A test notification should appear in approximately 5 seconds."
        );
      } else {
        Alert.alert(
          "Scheduling Failed",
          "Check the Metro terminal logs for the error."
        );
      }
    } catch (error) {
      console.error("[Home] Notification test failed:", error);
      Alert.alert("Error", "Something went wrong while testing notifications.");
    } finally {
      setTestingNotification(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: bgColor }}
      contentContainerStyle={{ paddingBottom: 98 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Circular Progress Bar */}
      <View className="flex-1 items-center p-2 rounded-b-[37] pt-6" style={{ backgroundColor: topSectionBg }}>
        <View className="w-full flex-row items-center justify-between p-4">
          <DrawerButton />
          <Text className="font-spaceBold text-2xl" style={{ color: "#fff" }}>
            Daily Progress
          </Text>

          <TouchableOpacity
            onPress={() => setNotificationModalVisible(true)}
            className="rounded-lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
              padding: 5,
              borderRadius: 10,
              margin: 2,
              position: 'relative',
            }}
          >
            <Ionicons name="notifications-outline" size={27} color={"white"} />

            {unreadCount > 0 && (
              <View style={{
                position: 'absolute',
                top: -4,
                right: -4,
                backgroundColor: '#dc3545',
                borderRadius: 10,
                minWidth: 20,
                height: 20,
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 4,
              }}>
                <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold', fontFamily: 'SpaceGrotesk-Bold' }}>
                  {unreadCount > 99 ? '99+' : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <CircularProgressBar
          currentDoses={currentDoses}
          totalDoses={totalDoses}
        />
      </View>

      {/* Notification Modal */}
      <NotificationModal
        visible={notificationModalVisible}
        onClose={() => setNotificationModalVisible(false)}
      />

      {/* Quick Action Section */}
      <Text className="mt-6 font-spaceBold text-2xl p-4" style={{ color: textColor }}>
        Quick Actions
      </Text>

      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        className="space-x-2 px-2"
      >
        <QuickActionCard
          iconName={'add-circle-outline'}
          text={`Add\nMedication`}
          route={'/(drawer)/addMedication'}
          iconBg="bg-blue-500"
          darkMode={isDark}
        />
        <QuickActionCard
          iconName={'calendar-outline'}
          text={'Search\nDose'}
          route={'/(tabs)/calendar'}
          iconBg="bg-orange-600"
          darkMode={isDark}
        />
        <QuickActionCard
          iconName={'time-outline'}
          text={'Log\nHistory'}
          route={'/(tabs)/allMeds'}
          iconBg="bg-cyan-600"
          darkMode={isDark}
        />
        <QuickActionCard
          iconName={'medical-outline'}
          text={'Refill Tracker'}
          iconBg="bg-pink-500"
          darkMode={isDark}
        />
      </ScrollView>


      <Text className="mt-6 font-spaceBold text-2xl p-4" style={{ color: textColor }}>
        Today&apos;s Schedule
      </Text>

      {medicines.length > 0 && medicines.slice().reverse().map((med) => (
        <MedicineComponent
          key={med.id}
          name={med.name}
          dose={med.dose}
          time={med.time.join(' & ')}
          isTaken={med.isTaken}
          onToggle={() => toggleTaken(med.id)}
          darkMode={isDark}
        />
      ))}
    </ScrollView>
  );
};

export default Home;
