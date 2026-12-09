import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Spline.ts
const Spline = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "19",
		cy: "5",
		r: "2"
	}), circle({
		cx: "5",
		cy: "19",
		r: "2"
	}), path({ d: "M5 17A12 12 0 0 1 17 5" }));
};
export { Spline };

//# sourceMappingURL=Spline.js.map