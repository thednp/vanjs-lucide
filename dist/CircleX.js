import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleX.ts
const CircleX = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m15 9-6 6" }), path({ d: "m9 9 6 6" }));
};
export { CircleX };

//# sourceMappingURL=CircleX.js.map