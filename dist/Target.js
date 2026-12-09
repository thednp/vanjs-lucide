import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Target.ts
const Target = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), circle({
		cx: "12",
		cy: "12",
		r: "6"
	}), circle({
		cx: "12",
		cy: "12",
		r: "2"
	}));
};
export { Target };

//# sourceMappingURL=Target.js.map