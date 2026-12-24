import satori from "satori";
import sharp from "sharp";
import icon from "$public/notes.svg?raw";
import { loadFont } from ".";

export default async ({ locale, title, description }: { locale: string; title: string; description: string }) => {
	const svg = await satori(
		{
			type: "div",
			props: {
				style: {
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: "1.5rem",
					background: "#fffdf8"
				},
				children: [
					{
						type: "img",
						props: {
							src: `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`,
							alt: "LOGO",
							width: 84,
							height: 84
						}
					},
					{
						type: "span",
						props: {
							style: {
								fontSize: "4rem",
								fontWeight: 900,
								color: "#332e38",
								textAlign: "center"
							},
							children: title
						}
					},
					{
						type: "span",
						props: {
							style: {
								fontSize: "1.75rem",
								color: "#625869",
								textAlign: "center",
								maxWidth: "75%"
							},
							children: description
						}
					}
				]
			}
		},
		{
			width: 1200,
			height: 630,
			fonts: [
				{
					name: "Serif",
					data: await loadFont(locale)
				}
			]
		}
	);

	return sharp(Buffer.from(svg)).resize(1200).png().toBuffer();
};
