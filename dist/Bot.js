import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Bot.ts
const Bot = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 8V4H8" }), rect({
		width: "16",
		height: "12",
		x: "4",
		y: "8",
		rx: "2"
	}), path({ d: "M2 14h2" }), path({ d: "M20 14h2" }), path({ d: "M15 13v2" }), path({ d: "M9 13v2" }));
};
export { Bot };

//# sourceMappingURL=Bot.js.map