import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleArrowRight.ts
const CircleArrowRight = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m12 16 4-4-4-4" }), path({ d: "M8 12h8" }));
};
export { CircleArrowRight };

//# sourceMappingURL=CircleArrowRight.js.map