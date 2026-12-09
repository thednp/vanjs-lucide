import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelTopOpen.ts
const PanelTopOpen = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 9h18" }), path({ d: "m15 14-3 3-3-3" }));
};
export { PanelTopOpen };

//# sourceMappingURL=PanelTopOpen.js.map