import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelBottomDashed.ts
const PanelBottomDashed = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M14 15h1" }), path({ d: "M19 15h2" }), path({ d: "M3 15h2" }), path({ d: "M9 15h1" }));
};
export { PanelBottomDashed };

//# sourceMappingURL=PanelBottomDashed.js.map