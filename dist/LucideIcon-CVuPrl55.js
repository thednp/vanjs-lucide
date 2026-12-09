import van from "vanjs-core";
// src/LucideIcon.ts
const svgNamespace = "http://www.w3.org/2000/svg";
const LucideIcon = (initialProps = {}, ...children) => {
	const { svg } = van.tags(svgNamespace);
	const props = Object.fromEntries(Object.entries(initialProps).filter(([, val]) => val));
	return svg({
		xmlns: svgNamespace,
		viewBox: "0 0 24 24",
		fill: "none",
		width: 24,
		height: 24,
		stroke: "currentColor",
		"stroke-width": 2,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		...props
	}, children);
};
export { svgNamespace as n, LucideIcon as t };

//# sourceMappingURL=LucideIcon-CVuPrl55.js.map