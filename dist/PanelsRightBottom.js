import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelsRightBottom.ts
const PanelsRightBottom = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 15h12" }), path({ d: "M15 3v18" }));
};
export { PanelsRightBottom };

//# sourceMappingURL=PanelsRightBottom.js.map