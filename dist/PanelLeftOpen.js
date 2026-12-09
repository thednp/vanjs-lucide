import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelLeftOpen.ts
const PanelLeftOpen = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M9 3v18" }), path({ d: "m14 9 3 3-3 3" }));
};
export { PanelLeftOpen };

//# sourceMappingURL=PanelLeftOpen.js.map