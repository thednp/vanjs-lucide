import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelBottomClose.ts
const PanelBottomClose = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 15h18" }), path({ d: "m15 8-3 3-3-3" }));
};
export { PanelBottomClose };

//# sourceMappingURL=PanelBottomClose.js.map