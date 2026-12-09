import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRoundPlus.ts
const UserRoundPlus = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 21a8 8 0 0 1 13.292-6" }), circle({
		cx: "10",
		cy: "8",
		r: "5"
	}), path({ d: "M19 16v6" }), path({ d: "M22 19h-6" }));
};
export { UserRoundPlus };

//# sourceMappingURL=UserRoundPlus.js.map