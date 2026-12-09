import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PanelsTopLeft.ts
const PanelsTopLeft = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 9h18" }), path({ d: "M9 21V9" }));
};
export { PanelsTopLeft };

//# sourceMappingURL=PanelsTopLeft.js.map