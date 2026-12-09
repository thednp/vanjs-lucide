import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CirclePile.ts
const CirclePile = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "19",
		r: "2"
	}), circle({
		cx: "12",
		cy: "5",
		r: "2"
	}), circle({
		cx: "16",
		cy: "12",
		r: "2"
	}), circle({
		cx: "20",
		cy: "19",
		r: "2"
	}), circle({
		cx: "4",
		cy: "19",
		r: "2"
	}), circle({
		cx: "8",
		cy: "12",
		r: "2"
	}));
};
export { CirclePile };

//# sourceMappingURL=CirclePile.js.map