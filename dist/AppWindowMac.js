import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/AppWindowMac.ts
const AppWindowMac = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "16",
		x: "2",
		y: "4",
		rx: "2"
	}), path({ d: "M6 8h.01" }), path({ d: "M10 8h.01" }), path({ d: "M14 8h.01" }));
};
export { AppWindowMac };

//# sourceMappingURL=AppWindowMac.js.map