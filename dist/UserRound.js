import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRound.ts
const UserRound = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "8",
		r: "5"
	}), path({ d: "M20 21a8 8 0 0 0-16 0" }));
};
export { UserRound };

//# sourceMappingURL=UserRound.js.map