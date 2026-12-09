import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GripVertical.ts
const GripVertical = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "9",
		cy: "12",
		r: "1"
	}), circle({
		cx: "9",
		cy: "5",
		r: "1"
	}), circle({
		cx: "9",
		cy: "19",
		r: "1"
	}), circle({
		cx: "15",
		cy: "12",
		r: "1"
	}), circle({
		cx: "15",
		cy: "5",
		r: "1"
	}), circle({
		cx: "15",
		cy: "19",
		r: "1"
	}));
};
export { GripVertical };

//# sourceMappingURL=GripVertical.js.map