import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Request notification permission
export async function requestNotificationPermissionsV2() {
    if (Platform.OS === 'web') return false;

    try {
        const { status: existingStatus } =
            await Notifications.getPermissionsAsync();

        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const { status } =
                await Notifications.requestPermissionsAsync();

            finalStatus = status;
        }

        console.log('[Notifications V2] Permission:', finalStatus);

        return finalStatus === 'granted';
    } catch (error) {
        console.error('[Notifications V2] Permission error:', error);
        return false;
    }
}

// Convert medicine date and time into a local Date object
function createLocalNotificationDate(dateString, timeString, dayOffset) {
    const [year, month, day] = dateString.split('-').map(Number);

    const match = timeString.trim().match(
        /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
    );

    if (!match) {
        throw new Error(`Invalid medicine time: ${timeString}`);
    }

    let hour = Number(match[1]);
    const minute = Number(match[2]);
    const period = match[3].toUpperCase();

    if (hour < 1 || hour > 12 || minute < 0 || minute > 59) {
        throw new Error(`Invalid medicine time: ${timeString}`);
    }

    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;

    return new Date(
        year,
        month - 1,
        day + dayOffset,
        hour,
        minute,
        0,
        0
    );
}

// Schedule all reminders for one medicine
export async function scheduleMedicineNotificationsV2(medicine) {
    if (!medicine?.isReminder) return [];

    const hasPermission = await requestNotificationPermissionsV2();

    if (!hasPermission) {
        throw new Error('Notification permission has not been granted.');
    }

    if (
        !medicine.startDate ||
        !Array.isArray(medicine.time) ||
        medicine.time.length === 0 ||
        !Number.isInteger(Number(medicine.howManyDays)) ||
        Number(medicine.howManyDays) <= 0
    ) {
        throw new Error('Invalid medicine schedule information.');
    }

    const notificationIds = [];

    try {
        for (let day = 0; day < Number(medicine.howManyDays); day++) {
            for (const timeString of medicine.time) {
                const notificationDate = createLocalNotificationDate(
                    medicine.startDate,
                    timeString,
                    day
                );

                // Ignore reminders whose scheduled time has already passed.
                if (notificationDate.getTime() <= Date.now()) {
                    continue;
                }

                const id = await Notifications.scheduleNotificationAsync({
                    content: {
                        title: '💊 Medicine Reminder',
                        body: `Time to take ${medicine.name} (${medicine.dose})`,
                        sound: 'default',
                        priority: Notifications.AndroidNotificationPriority.HIGH,
                        data: {
                            medicineId: medicine.id,
                            medicineName: medicine.name,
                            dose: medicine.dose,
                            time: timeString,
                            scheduledDate: notificationDate.toISOString(),
                        },
                    },
                    trigger: {
                        type: Notifications.SchedulableTriggerInputTypes.DATE,
                        date: notificationDate,
                    },
                });

                notificationIds.push(id);

                console.log(
                    '[Notifications V2] Scheduled:',
                    medicine.name,
                    notificationDate.toString(),
                    id
                );
            }
        }

        console.log(
            `[Notifications V2] Total scheduled for ${medicine.name}:`,
            notificationIds.length
        );

        return notificationIds;
    } catch (error) {
        // Roll back notifications already scheduled for this medicine.
        await cancelMedicineNotificationsV2(notificationIds);

        console.error('[Notifications V2] Scheduling failed:', error);
        throw error;
    }
}

// Cancel reminders belonging to one medicine
export async function cancelMedicineNotificationsV2(notificationIds) {
    if (!Array.isArray(notificationIds)) return;

    for (const id of notificationIds) {
        try {
            await Notifications.cancelScheduledNotificationAsync(id);
        } catch (error) {
            console.error('[Notifications V2] Cancellation failed:', id, error);
        }
    }
}

// Cancel every scheduled notification
export async function cancelAllNotificationsV2() {
    try {
        await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
        console.error('[Notifications V2] Cancel all failed:', error);
    }
}

// Retrieve all scheduled notifications
export async function getAllScheduledNotificationsV2() {
    try {
        return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
        console.error('[Notifications V2] Retrieval failed:', error);
        return [];
    }
}
