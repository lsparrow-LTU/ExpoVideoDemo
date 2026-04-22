import { StyleSheet, useColorScheme } from "react-native";

const colors =
{
	light:
	{
		background: "#fff",
		text: "#000",
	},
	dark:
	{
		background: "#1f1f1f",
		text: "#fff",
	},
}


export function useStyles()
{
	const scheme = useColorScheme();
	const theme = scheme === "unspecified" ? "light" : scheme;

	return StyleSheet.create(
	{
		header:
		{
			backgroundColor: colors[theme].background,
			color: colors[theme].text,
		},
		container:
		{
			backgroundColor: colors[theme].background,
			flexDirection: "column",
			height: "100%",
		},
		video:
		{
			backgroundColor: "#000",
			// Make the video player take up any remaining space
			// after the heading and video selection buttons are added.
			flexGrow: 1,
			width: "100%",
			// Workaround to fix video player growing too big
			// (and overflowing off the page) on Firefox.
			// I don't know how this doesn't break the player layout entirely.
			height: 0,
		},
		buttons:
		{
			flexDirection: "row",
			justifyContent: "center",
			gap: 16,
			padding: 16,
		},
		button:
		{
			backgroundColor: "#2196F3",
			paddingVertical: 8,
			paddingHorizontal: 16,
			borderRadius: 32,
		},
		buttonText:
		{
			color: "#fff",
			fontSize: 16,
		},
	});
}
