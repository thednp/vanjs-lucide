import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRoundCheck.ts
const UserRoundCheck = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 21a8 8 0 0 1 13.292-6" }), circle({
		cx: "10",
		cy: "8",
		r: "5"
	}), path({ d: "m16 19 2 2 4-4" }));
};
export { UserRoundCheck };

//# sourceMappingURL=UserRoundCheck.js.map