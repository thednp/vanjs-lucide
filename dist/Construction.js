import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Construction.ts
const Construction = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		x: "2",
		y: "6",
		width: "20",
		height: "8",
		rx: "1"
	}), path({ d: "M17 14v7" }), path({ d: "M7 14v7" }), path({ d: "M17 3v3" }), path({ d: "M7 3v3" }), path({ d: "M10 14 2.3 6.3" }), path({ d: "m14 6 7.7 7.7" }), path({ d: "m8 6 8 8" }));
};
export { Construction };

//# sourceMappingURL=Construction.js.map