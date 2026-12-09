import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquarePercent.ts
const SquarePercent = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m15 9-6 6" }), path({ d: "M9 9h.01" }), path({ d: "M15 15h.01" }));
};
export { SquarePercent };

//# sourceMappingURL=SquarePercent.js.map