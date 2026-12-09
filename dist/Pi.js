import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Pi.ts
const Pi = (props = {}) => {
	const { line, path } = van.tags(svgNamespace);
	return LucideIcon(props, line({
		x1: "9",
		x2: "9",
		y1: "4",
		y2: "20"
	}), path({ d: "M4 7c0-1.7 1.3-3 3-3h13" }), path({ d: "M18 20c-1.7 0-3-1.3-3-3V4" }));
};
export { Pi };

//# sourceMappingURL=Pi.js.map