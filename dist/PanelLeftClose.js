import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelLeftClose.ts
const PanelLeftClose = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M9 3v18" }), path({ d: "m16 15-3-3 3-3" }));
};
export { PanelLeftClose };

//# sourceMappingURL=PanelLeftClose.js.map