import satori from "satori";
import sharp from "sharp";
import icon from "$public/notes.svg?raw";
import { loadFont } from ".";

export default async ({
	locale,
	type,
	author,
	title,
	time,
	series,
	tags
}: {
	locale: string;
	type: string;
	author: string;
	title: string;
	time: string;
	series?: string;
	tags?: string[];
}) => {
	const svg = await satori(
		{
			type: "div",
			props: {
				style: {
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "3rem",
					width: "100%",
					height: "100%",
					background: "#fffdf8"
				},
				children: [
					{
						type: "div",
						props: {
							style: {
								display: "flex",
								flexDirection: "column",
								justifyContent: "space-between",
								flexGrow: 1
							},
							children: [
								{
									type: "span",
									props: {
										style: {
											alignSelf: "flex-start",
											borderLeft: "0.5rem solid #ffdf83",
											padding: "0.25rem 1rem 0.75rem",
											fontSize: "1.5rem"
										},
										children: [
											type,
											series
												? {
														type: "span",
														props: {
															children: [
																{
																	type: "span",
																	props: {
																		style: { padding: "0 0.5rem" },
																		children: "·"
																	}
																},
																series
															]
														}
													}
												: null
										]
									}
								},
								{
									type: "span",
									props: {
										style: { fontSize: "4rem" },
										children: title
									}
								},
								{
									type: "div",
									props: {
										style: {
											display: "flex",
											gap: "1rem",
											alignItems: "center",
											fontSize: "1.25rem",
											color: "#555555"
										},
										children: [
											{
												type: "time",
												props: { children: time }
											},
											...(tags?.length
												? [
														{
															type: "span",
															key: "separator",
															props: {
																style: {
																	height: "100%",
																	borderLeft: "0.125rem solid"
																}
															}
														},
														...tags.map(tag => ({
															type: "span",
															key: tag,
															props: { children: `#${tag}` }
														}))
													]
												: [])
										]
									}
								}
							]
						}
					},
					{
						type: "hr",
						props: {
							style: {
								margin: "2.5rem 0 2rem",
								borderTop: "0.125rem solid #ded5cb"
							}
						}
					},
					{
						type: "div",
						props: {
							style: { display: "flex", alignItems: "center", gap: "1rem", fontSize: "2rem" },
							children: [
								{
									type: "img",
									props: { src: `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`, height: 42, width: 42 }
								},
								author
							]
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
