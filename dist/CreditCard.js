import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CreditCard.ts
const CreditCard = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "14",
		x: "2",
		y: "5",
		rx: "2"
	}), line({
		x1: "2",
		x2: "22",
		y1: "10",
		y2: "10"
	}));
};
export { CreditCard };

//# sourceMappingURL=CreditCard.js.map