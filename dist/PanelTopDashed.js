import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelTopDashed.ts
const PanelTopDashed = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M14 9h1" }), path({ d: "M19 9h2" }), path({ d: "M3 9h2" }), path({ d: "M9 9h1" }));
};
export { PanelTopDashed };

//# sourceMappingURL=PanelTopDashed.js.map