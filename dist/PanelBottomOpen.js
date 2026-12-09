import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelBottomOpen.ts
const PanelBottomOpen = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 15h18" }), path({ d: "m9 10 3-3 3 3" }));
};
export { PanelBottomOpen };

//# sourceMappingURL=PanelBottomOpen.js.map