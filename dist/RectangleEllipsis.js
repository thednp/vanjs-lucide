import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/RectangleEllipsis.ts
const RectangleEllipsis = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "12",
		x: "2",
		y: "6",
		rx: "2"
	}), path({ d: "M12 12h.01" }), path({ d: "M17 12h.01" }), path({ d: "M7 12h.01" }));
};
export { RectangleEllipsis };

//# sourceMappingURL=RectangleEllipsis.js.map