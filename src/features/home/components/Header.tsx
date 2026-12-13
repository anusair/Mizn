import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Header = () => {
  const [currentTime, setCurrentTime] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    hours: new Date().getHours(),
    minutes: new Date().getMinutes(),
    seconds: new Date().getSeconds(),
  });

  const [greeting, setGreetingMessage] = useState<string>("");

  const [period, setPeriod] = useState<string>("");

  const [timeFormat, setTimeFormat] = useState("12-hour");

  const displayHours =
    timeFormat === "12-hour" ? currentTime.hours % 12 || 12 : currentTime.hours;

  const insets = useSafeAreaInsets();

  function handleTime(hours: number) {
    if (hours < 12) {
      setGreetingMessage("Good Morning");
      setPeriod("AM");
    } else if (hours < 18) {
      setGreetingMessage("Good Afternoon");
      setPeriod("PM");
    } else {
      setGreetingMessage("Good Evening");
      setPeriod("PM");
    }
  }

  useEffect(() => {
    const time = setInterval(() => {
      setCurrentTime({
        hours: new Date().getHours(),
        minutes: new Date().getMinutes(),
        seconds: new Date().getSeconds(),
      });
    }, 1000);

    return () => clearInterval(time);
  }, []);

  useEffect(() => {
    handleTime(currentTime.hours);
  }, [currentTime.hours]);

  return (
    <LinearGradient
      colors={["#163A2B", "#52B788"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, { paddingTop: insets.top + 20 }]}
    >
      <Image
        source={require("../../../../assets/images/monestra-background.png")}
        style={styles.leaves}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.greeting}>{greeting}</Text>

        <Text style={styles.subtitle}>Keep your plants happy 🌱</Text>
      </View>
    </LinearGradient>
  );
};

export default Header;

const headerStyles = StyleSheet.create({
  container: {
    height: 420,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    overflow: "hidden",
  },
});

const clockStyles = StyleSheet.create({
  time: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});

const styles = StyleSheet.create({
  container: {
    height: 420,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
  },
  leaves: {
    position: "absolute",
    width: 480,
    height: 480,
    right: -87,
    top: 70,
    opacity: 0.75,
  },
  content: {
    marginTop: 100,
    zIndex: 1,
  },

  greeting: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#D8F3DC",
    fontSize: 18,
    marginTop: 12,
  },
});
