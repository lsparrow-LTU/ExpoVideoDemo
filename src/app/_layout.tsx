import { useStyles } from "@/hooks/useStyles";
import { Stack } from "expo-router";
import { setBackgroundColorAsync } from "expo-system-ui";
import { useEffect } from "react";
import { useColorScheme } from "react-native";

export default function RootLayout()
{
	const styles = useStyles();
	const scheme = useColorScheme();

	useEffect(() =>
	{
		setBackgroundColorAsync(styles.container.backgroundColor);
	},
	[scheme]);

	return (
		<Stack>
			<Stack.Header style={styles.header}/>
			<Stack.Screen name="index" options={{title: "Expo Video Demo"}}/>
		</Stack>
	);
}
