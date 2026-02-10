import { TypeCompatibilityPage } from "~/pages/type-compatibility/ui/page";

export function meta() {
	return [
		{ title: "PokeDex - タイプ相性表" },
		{ name: "description", content: "ポケモンのタイプ相性を確認できます。" },
	];
}

export default function TypeCompatibility() {
	return <TypeCompatibilityPage />;
}
