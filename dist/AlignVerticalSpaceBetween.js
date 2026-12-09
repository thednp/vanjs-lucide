import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/AlignVerticalSpaceBetween.ts
const AlignVerticalSpaceBetween = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "14",
		height: "6",
		x: "5",
		y: "15",
		rx: "2"
	}), rect({
		width: "10",
		height: "6",
		x: "7",
		y: "3",
		rx: "2"
	}), path({ d: "M2 21h20" }), path({ d: "M2 3h20" }));
};
export { AlignVerticalSpaceBetween };

//# sourceMappingURL=AlignVerticalSpaceBetween.js.map