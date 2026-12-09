import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/EllipsisVertical.ts
const EllipsisVertical = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "1"
	}), circle({
		cx: "12",
		cy: "5",
		r: "1"
	}), circle({
		cx: "12",
		cy: "19",
		r: "1"
	}));
};
export { EllipsisVertical };

//# sourceMappingURL=EllipsisVertical.js.map