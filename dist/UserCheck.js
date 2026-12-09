import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserCheck.ts
const UserCheck = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m16 11 2 2 4-4" }), path({ d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), circle({
		cx: "9",
		cy: "7",
		r: "4"
	}));
};
export { UserCheck };

//# sourceMappingURL=UserCheck.js.map