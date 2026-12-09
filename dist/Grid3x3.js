import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Grid3x3.ts
const Grid3x3 = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M3 9h18" }), path({ d: "M3 15h18" }), path({ d: "M9 3v18" }), path({ d: "M15 3v18" }));
};
export { Grid3x3 };

//# sourceMappingURL=Grid3x3.js.map