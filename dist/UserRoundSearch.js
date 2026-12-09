import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRoundSearch.ts
const UserRoundSearch = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "10",
		cy: "8",
		r: "5"
	}), path({ d: "M2 21a8 8 0 0 1 10.434-7.62" }), circle({
		cx: "18",
		cy: "18",
		r: "3"
	}), path({ d: "m22 22-1.9-1.9" }));
};
export { UserRoundSearch };

//# sourceMappingURL=UserRoundSearch.js.map