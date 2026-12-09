import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CaseLower.ts
const CaseLower = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M10 9v7" }), path({ d: "M14 6v10" }), circle({
		cx: "17.5",
		cy: "12.5",
		r: "3.5"
	}), circle({
		cx: "6.5",
		cy: "12.5",
		r: "3.5"
	}));
};
export { CaseLower };

//# sourceMappingURL=CaseLower.js.map