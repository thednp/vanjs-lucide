import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/LayoutTemplate.ts
const LayoutTemplate = (props = {}) => {
	const { rect } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "7",
		x: "3",
		y: "3",
		rx: "1"
	}), rect({
		width: "9",
		height: "7",
		x: "3",
		y: "14",
		rx: "1"
	}), rect({
		width: "5",
		height: "7",
		x: "16",
		y: "14",
		rx: "1"
	}));
};
export { LayoutTemplate };

//# sourceMappingURL=LayoutTemplate.js.map