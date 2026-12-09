import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleArrowLeft.ts
const CircleArrowLeft = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m12 8-4 4 4 4" }), path({ d: "M16 12H8" }));
};
export { CircleArrowLeft };

//# sourceMappingURL=CircleArrowLeft.js.map