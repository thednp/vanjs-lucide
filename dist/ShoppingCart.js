import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ShoppingCart.ts
const ShoppingCart = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "8",
		cy: "21",
		r: "1"
	}), circle({
		cx: "19",
		cy: "21",
		r: "1"
	}), path({ d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" }));
};
export { ShoppingCart };

//# sourceMappingURL=ShoppingCart.js.map