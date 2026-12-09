import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelLeftDashed.ts
const PanelLeftDashed = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M9 14v1" }), path({ d: "M9 19v2" }), path({ d: "M9 3v2" }), path({ d: "M9 9v1" }));
};
export { PanelLeftDashed };

//# sourceMappingURL=PanelLeftDashed.js.map