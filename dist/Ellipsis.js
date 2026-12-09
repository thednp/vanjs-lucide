import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Ellipsis.ts
const Ellipsis = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "1"
	}), circle({
		cx: "19",
		cy: "12",
		r: "1"
	}), circle({
		cx: "5",
		cy: "12",
		r: "1"
	}));
};
export { Ellipsis };

//# sourceMappingURL=Ellipsis.js.map