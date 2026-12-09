import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleEllipsis.ts
const CircleEllipsis = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M17 12h.01" }), path({ d: "M12 12h.01" }), path({ d: "M7 12h.01" }));
};
export { CircleEllipsis };

//# sourceMappingURL=CircleEllipsis.js.map