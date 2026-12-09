import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleArrowUp.ts
const CircleArrowUp = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m16 12-4-4-4 4" }), path({ d: "M12 16V8" }));
};
export { CircleArrowUp };

//# sourceMappingURL=CircleArrowUp.js.map